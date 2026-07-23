import type { AuthChangeEvent, Session, User } from "@supabase/supabase-js";

import { isSupabaseConfigured, requireSupabaseClient, supabaseStatus } from "@/services/supabase/client";
import type { AuthSession, AuthUser, SignInInput, SignUpInput } from "@/types";
import { createProfileIfMissing } from "@/features/profile/profileService";

export type AuthActionResult = {
  ok: boolean;
  message?: string;
  session?: AuthSession | null;
  user?: AuthUser | null;
  needsEmailConfirmation?: boolean;
};

export type AuthSubscription = {
  unsubscribe: () => void;
};

function toAuthUser(user: User | null): AuthUser | null {
  if (!user) {
    return null;
  }

  return {
    id: user.id,
    email: user.email ?? "",
    displayName:
      typeof user.user_metadata?.display_name === "string"
        ? user.user_metadata.display_name
        : undefined
  };
}

function toAuthSession(session: Session | null): AuthSession | null {
  if (!session) {
    return null;
  }

  return {
    accessToken: session.access_token,
    refreshToken: session.refresh_token,
    expiresAt: session.expires_at,
    user: toAuthUser(session.user)
  };
}

function getFriendlyAuthMessage(error: unknown) {
  if (!isSupabaseConfigured) {
    return supabaseStatus;
  }

  const message = error instanceof Error ? error.message.toLowerCase() : "";

  if (message.includes("invalid login") || message.includes("invalid credentials")) {
    return "Email ou senha invalidos.";
  }

  if (message.includes("email")) {
    return "Verifique o email informado e tente novamente.";
  }

  if (message.includes("password")) {
    return "Verifique a senha e tente novamente.";
  }

  return "Nao foi possivel concluir a autenticacao agora. Tente novamente.";
}

export async function signInWithEmail(input: SignInInput): Promise<AuthActionResult> {
  try {
    const client = requireSupabaseClient();
    const { data, error } = await client.auth.signInWithPassword({
      email: input.email.trim(),
      password: input.password
    });

    if (error) {
      return { ok: false, message: getFriendlyAuthMessage(error) };
    }

    return {
      ok: true,
      session: toAuthSession(data.session),
      user: toAuthUser(data.user)
    };
  } catch (error) {
    return { ok: false, message: getFriendlyAuthMessage(error) };
  }
}

export async function signUpWithEmail(input: SignUpInput): Promise<AuthActionResult> {
  try {
    const client = requireSupabaseClient();
    const { data, error } = await client.auth.signUp({
      email: input.email.trim(),
      password: input.password,
      options: {
        data: {
          display_name: input.displayName.trim()
        }
      }
    });

    if (error) {
      return { ok: false, message: getFriendlyAuthMessage(error) };
    }

    if (data.user) {
      await createProfileIfMissing({
        id: data.user.id,
        email: data.user.email ?? input.email.trim(),
        displayName: input.displayName.trim(),
        dailyGoalMinutes: 10,
        themeMode: "system"
      }).catch(() => null);
    }

    return {
      ok: true,
      needsEmailConfirmation: Boolean(data.user && !data.session),
      session: toAuthSession(data.session),
      user: toAuthUser(data.user)
    };
  } catch (error) {
    return { ok: false, message: getFriendlyAuthMessage(error) };
  }
}

export async function signOut(): Promise<AuthActionResult> {
  try {
    const client = requireSupabaseClient();
    const { error } = await client.auth.signOut();

    if (error) {
      return { ok: false, message: getFriendlyAuthMessage(error) };
    }

    return { ok: true };
  } catch (error) {
    return { ok: false, message: getFriendlyAuthMessage(error) };
  }
}

export async function sendPasswordReset(email: string): Promise<AuthActionResult> {
  try {
    const client = requireSupabaseClient();
    const { error } = await client.auth.resetPasswordForEmail(email.trim());

    if (error) {
      return { ok: false, message: getFriendlyAuthMessage(error) };
    }

    return {
      ok: true,
      message: "Se este email estiver cadastrado, enviaremos instrucoes de recuperacao."
    };
  } catch (error) {
    return { ok: false, message: getFriendlyAuthMessage(error) };
  }
}

export async function getCurrentSession(): Promise<AuthSession | null> {
  if (!isSupabaseConfigured) {
    return null;
  }

  const client = requireSupabaseClient();
  const { data, error } = await client.auth.getSession();

  if (error) {
    return null;
  }

  return toAuthSession(data.session);
}

export function onAuthStateChange(callback: (session: AuthSession | null, event: AuthChangeEvent) => void) {
  if (!isSupabaseConfigured) {
    return { unsubscribe: () => undefined };
  }

  const client = requireSupabaseClient();
  const { data } = client.auth.onAuthStateChange((event, session) => {
    callback(toAuthSession(session), event);
  });

  return data.subscription;
}

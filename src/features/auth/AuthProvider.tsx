import { useRouter, useSegments } from "expo-router";
import type { PropsWithChildren } from "react";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { ActivityIndicator, View } from "react-native";

import { AppText } from "@/components/base/AppText";
import {
  getCurrentSession,
  onAuthStateChange,
  sendPasswordReset,
  signInWithEmail,
  signOut as signOutService,
  signUpWithEmail,
  type AuthActionResult
} from "@/features/auth/authService";
import { isSupabaseConfigured } from "@/services/supabase/client";
import { useTheme } from "@/theme/theme";
import type { AuthContextValue, AuthSession, SignInInput, SignUpInput } from "@/types";

export const AuthContext = createContext<AuthContextValue | null>(null);

function useAuthContextValue() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth precisa estar dentro de AuthProvider.");
  }

  return context;
}

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    getCurrentSession()
      .then((currentSession) => {
        if (isMounted) {
          setSession(currentSession);
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    const subscription = onAuthStateChange((nextSession) => {
      setSession(nextSession);
      setIsLoading(false);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const signIn = useCallback(async (input: SignInInput) => {
    setError(null);
    const result = await signInWithEmail(input);
    if (!result.ok && result.message) {
      setError(result.message);
    }
    if (result.session) {
      setSession(result.session);
    }
    return result;
  }, []);

  const signUp = useCallback(async (input: SignUpInput) => {
    setError(null);
    const result = await signUpWithEmail(input);
    if (!result.ok && result.message) {
      setError(result.message);
    }
    if (result.session) {
      setSession(result.session);
    }
    return result;
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    setError(null);
    const result = await sendPasswordReset(email);
    if (!result.ok && result.message) {
      setError(result.message);
    }
    return result;
  }, []);

  const signOut = useCallback(async (): Promise<AuthActionResult> => {
    setError(null);
    const result = await signOutService();
    if (result.ok) {
      setSession(null);
    } else if (result.message) {
      setError(result.message);
    }
    return result;
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      error,
      isAuthenticated: Boolean(session?.user),
      isConfigured: isSupabaseConfigured,
      isLoading,
      resetPassword,
      session,
      signIn,
      signOut,
      signUp,
      user: session?.user ?? null
    }),
    [error, isLoading, resetPassword, session, signIn, signOut, signUp]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function AuthRouteGate({ children }: PropsWithChildren) {
  const router = useRouter();
  const segments = useSegments();
  const theme = useTheme();
  const context = useAuthContextValue();

  useEffect(() => {
    if (!context.isConfigured || context.isLoading) {
      return;
    }

    const inPublicGroup = segments[0] === "(public)";

    if (!context.isAuthenticated && !inPublicGroup) {
      router.replace("/(public)/welcome");
    }

    if (context.isAuthenticated && inPublicGroup) {
      router.replace("/(tabs)/home");
    }
  }, [context.isAuthenticated, context.isConfigured, context.isLoading, router, segments]);

  if (context.isConfigured && context.isLoading) {
    return (
      <View
        style={{
          alignItems: "center",
          backgroundColor: theme.colors.background,
          flex: 1,
          gap: theme.spacing.md,
          justifyContent: "center",
          padding: theme.spacing.lg
        }}
      >
        <ActivityIndicator color={theme.colors.primary} />
        <AppText color="secondary">Carregando sessao...</AppText>
      </View>
    );
  }

  return <>{children}</>;
}

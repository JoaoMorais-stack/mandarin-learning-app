import { getSupabaseClient } from "@/services/supabase/client";
import type { ThemeMode, UserProfile } from "@/types";

type ProfileRow = {
  id: string;
  email: string;
  display_name: string | null;
  avatar_url: string | null;
  daily_goal_minutes: number | null;
  theme_mode: ThemeMode | null;
  preferred_language: string | null;
  created_at?: string;
  updated_at?: string;
};

type ProfileUpdateInput = Partial<
  Pick<UserProfile, "avatarUrl" | "dailyGoalMinutes" | "displayName" | "preferredLanguage" | "themeMode">
>;

type UploadAvatarResult = {
  ok: boolean;
  message: string;
  avatarUrl?: string;
};

function mapProfile(row: ProfileRow): UserProfile {
  return {
    avatarUrl: row.avatar_url ?? undefined,
    createdAt: row.created_at,
    dailyGoalMinutes: row.daily_goal_minutes ?? 10,
    displayName: row.display_name ?? row.email,
    email: row.email,
    id: row.id,
    preferredLanguage: row.preferred_language ?? undefined,
    themeMode: row.theme_mode ?? "system",
    updatedAt: row.updated_at
  };
}

function toProfileRow(profile: UserProfile): ProfileRow {
  return {
    avatar_url: profile.avatarUrl ?? null,
    daily_goal_minutes: profile.dailyGoalMinutes,
    display_name: profile.displayName,
    email: profile.email,
    id: profile.id,
    preferred_language: profile.preferredLanguage ?? "pt-BR",
    theme_mode: profile.themeMode
  };
}

export async function getProfile(userId: string): Promise<UserProfile | null> {
  const client = getSupabaseClient();

  if (!client) {
    return null;
  }

  const { data, error } = await client
    .from("profiles")
    .select(
      "id,email,display_name,avatar_url,daily_goal_minutes,theme_mode,preferred_language,created_at,updated_at"
    )
    .eq("id", userId)
    .maybeSingle();

  if (error) {
    throw new Error("Nao foi possivel carregar o perfil.");
  }

  return data ? mapProfile(data as ProfileRow) : null;
}

export async function createProfileIfMissing(profile: UserProfile): Promise<UserProfile | null> {
  const client = getSupabaseClient();

  if (!client) {
    return null;
  }

  const { data, error } = await client
    .from("profiles")
    .upsert(toProfileRow(profile), { onConflict: "id" })
    .select(
      "id,email,display_name,avatar_url,daily_goal_minutes,theme_mode,preferred_language,created_at,updated_at"
    )
    .single();

  if (error) {
    throw new Error("Nao foi possivel criar o perfil.");
  }

  return mapProfile(data as ProfileRow);
}

export async function updateProfile(userId: string, updates: ProfileUpdateInput): Promise<UserProfile | null> {
  const client = getSupabaseClient();

  if (!client) {
    return null;
  }

  const rowUpdates: Partial<ProfileRow> = {};

  if (updates.avatarUrl !== undefined) {
    rowUpdates.avatar_url = updates.avatarUrl;
  }

  if (updates.dailyGoalMinutes !== undefined) {
    rowUpdates.daily_goal_minutes = updates.dailyGoalMinutes;
  }

  if (updates.displayName !== undefined) {
    rowUpdates.display_name = updates.displayName;
  }

  if (updates.preferredLanguage !== undefined) {
    rowUpdates.preferred_language = updates.preferredLanguage;
  }

  if (updates.themeMode !== undefined) {
    rowUpdates.theme_mode = updates.themeMode;
  }

  const { data, error } = await client
    .from("profiles")
    .update(rowUpdates)
    .eq("id", userId)
    .select(
      "id,email,display_name,avatar_url,daily_goal_minutes,theme_mode,preferred_language,created_at,updated_at"
    )
    .single();

  if (error) {
    throw new Error("Nao foi possivel atualizar o perfil.");
  }

  return mapProfile(data as ProfileRow);
}

export async function uploadAvatar(): Promise<UploadAvatarResult> {
  return {
    ok: false,
    message: "Upload de avatar sera conectado ao Supabase Storage em um prompt futuro."
  };
}

import AsyncStorage from "@react-native-async-storage/async-storage";

import { getSupabaseClient, isSupabaseConfigured } from "@/services/supabase/client";
import type { ProgressSnapshot, ProgressSyncStatus } from "@/store/localProgress";

export type ProgressSyncResult = {
  error?: string;
  ok: boolean;
  status: ProgressSyncStatus;
  syncedAt?: string;
};

const localProgressSnapshotKey = "mandarim-do-zero-progress-snapshot-v1";

function notConfiguredResult(): ProgressSyncResult {
  return {
    error: "Supabase nao configurado; progresso mantido localmente.",
    ok: false,
    status: "not_configured"
  };
}

function errorResult(error: unknown): ProgressSyncResult {
  return {
    error: error instanceof Error ? error.message : "Nao foi possivel sincronizar progresso.",
    ok: false,
    status: "error"
  };
}

function toRemoteProgressRow(userId: string, snapshot: ProgressSnapshot) {
  return {
    completed_lessons_count: snapshot.completedLessonIds.length,
    completed_modules_count: 0,
    learned_characters_count: 0,
    learned_phrases_count: 0,
    learned_vocabulary_count: 0,
    last_study_date: snapshot.lastStudyDate ?? null,
    level: snapshot.level,
    streak_days: snapshot.streakDays,
    total_study_seconds: snapshot.totalStudyMinutes * 60,
    updated_at: new Date().toISOString(),
    user_id: userId,
    xp: snapshot.xp
  };
}

export async function getLocalProgressSnapshot() {
  const raw = await AsyncStorage.getItem(localProgressSnapshotKey);

  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as ProgressSnapshot;
  } catch {
    await AsyncStorage.removeItem(localProgressSnapshotKey);
    return null;
  }
}

export async function saveLocalProgressSnapshot(snapshot: ProgressSnapshot) {
  await AsyncStorage.setItem(localProgressSnapshotKey, JSON.stringify(snapshot));
}

export async function resetLocalProgressSnapshot() {
  await AsyncStorage.removeItem(localProgressSnapshotKey);
}

export async function getUserProgress(userId: string) {
  const client = getSupabaseClient();

  if (!client || !isSupabaseConfigured) {
    return { data: null, ...notConfiguredResult() };
  }

  try {
    const { data, error } = await client.from("user_progress").select("*").eq("user_id", userId).maybeSingle();

    if (error) {
      throw error;
    }

    return {
      data,
      ok: true,
      status: "synced" as ProgressSyncStatus
    };
  } catch (error) {
    return { data: null, ...errorResult(error) };
  }
}

export async function saveUserProgress(userId: string, snapshot: ProgressSnapshot): Promise<ProgressSyncResult> {
  const client = getSupabaseClient();

  await saveLocalProgressSnapshot(snapshot);

  if (!client || !isSupabaseConfigured) {
    return notConfiguredResult();
  }

  try {
    const syncedAt = new Date().toISOString();
    const { error } = await client.from("user_progress").upsert(toRemoteProgressRow(userId, snapshot), { onConflict: "user_id" });

    if (error) {
      throw error;
    }

    return {
      ok: true,
      status: "synced",
      syncedAt
    };
  } catch (error) {
    return errorResult(error);
  }
}

export async function completeLessonProgress(userId: string, lessonId: string, snapshot: ProgressSnapshot) {
  return saveUserProgress(userId, {
    ...snapshot,
    completedLessonIds: snapshot.completedLessonIds.includes(lessonId)
      ? snapshot.completedLessonIds
      : [...snapshot.completedLessonIds, lessonId]
  });
}

export async function completeQuizProgress(
  userId: string,
  quizId: string,
  lessonId: string | undefined,
  scorePercent: number,
  snapshot: ProgressSnapshot
) {
  return saveUserProgress(userId, {
    ...snapshot,
    completedLessonIds: lessonId && scorePercent >= 0.6 && !snapshot.completedLessonIds.includes(lessonId)
      ? [...snapshot.completedLessonIds, lessonId]
      : snapshot.completedLessonIds,
    completedQuizIds: snapshot.completedQuizIds.includes(quizId)
      ? snapshot.completedQuizIds
      : [...snapshot.completedQuizIds, quizId]
  });
}

export async function syncLocalProgressToCloud(userId: string, snapshot: ProgressSnapshot) {
  return saveUserProgress(userId, snapshot);
}

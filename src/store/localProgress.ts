import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { getLessonsByModule, localLessons, moduleZeroId } from "@/data/localContent";
import { getDueFlashcardIds, isSrsDue, scheduleFlashcardReview, type SrsCardState } from "@/features/review/srs";
import type { DifficultyRating, Lesson } from "@/types";

export type FavoriteKind = "character" | "vocabulary" | "phrase" | "flashcard";

export type FavoriteItem = {
  id: string;
  kind: FavoriteKind;
};

export type ProgressMode = "demo" | "local" | "cloud";

export type ProgressSyncStatus = "local" | "syncing" | "synced" | "error" | "not_configured";

export type PendingSyncType = "lesson" | "quiz" | "review" | "favorite" | "reset";

export type PendingSyncItem = {
  createdAt: string;
  entityId?: string;
  id: string;
  payload?: Record<string, unknown>;
  type: PendingSyncType;
};

export type ProgressSnapshot = {
  completedLessonIds: string[];
  completedQuizIds: string[];
  completedReviewSessions: number;
  currentModuleId: string;
  dailyGoalMinutes: number;
  favoriteItems: FavoriteItem[];
  lastFlashcardRating?: DifficultyRating;
  lastStudyDate?: string;
  level: number;
  reviewStates: Record<string, SrsCardState>;
  streakDays: number;
  studiedMinutesToday: number;
  totalStudyMinutes: number;
  xp: number;
};

export type LocalProgressState = ProgressSnapshot & {
  demoMode: boolean;
  lastSyncError?: string;
  lastSyncedAt?: string;
  pendingSyncQueue: PendingSyncItem[];
  progressMode: ProgressMode;
  syncStatus: ProgressSyncStatus;
  addXp: (amount: number) => void;
  clearPendingSyncQueue: () => void;
  completeLesson: (lessonId: string, xpReward?: number) => void;
  completeQuiz: (quizId: string, lessonId?: string, scorePercent?: number) => void;
  completeReviewSession: (rating?: DifficultyRating) => void;
  getModuleProgress: (moduleId: string) => number;
  getNextLesson: () => Lesson | undefined;
  getSnapshot: () => ProgressSnapshot;
  getDueFlashcardIds: (flashcardIds: string[]) => string[];
  isFavorite: (kind: FavoriteKind, id: string) => boolean;
  isFlashcardDue: (flashcardId: string) => boolean;
  isLessonAvailable: (lessonId: string) => boolean;
  markSynced: (syncedAt?: string) => void;
  markSyncError: (message: string) => void;
  markStudyActivity: (minutes?: number) => void;
  resetLocalProgress: () => void;
  reviewFlashcard: (flashcardId: string, rating: DifficultyRating) => void;
  setProgressMode: (mode: ProgressMode) => void;
  setSyncStatus: (status: ProgressSyncStatus) => void;
  toggleFavorite: (kind: FavoriteKind, id: string) => void;
};

const baseState = {
  completedLessonIds: [] as string[],
  completedQuizIds: [] as string[],
  completedReviewSessions: 0,
  currentModuleId: moduleZeroId,
  dailyGoalMinutes: 10,
  demoMode: true,
  favoriteItems: [] as FavoriteItem[],
  lastFlashcardRating: undefined as DifficultyRating | undefined,
  lastStudyDate: undefined as string | undefined,
  lastSyncError: undefined as string | undefined,
  lastSyncedAt: undefined as string | undefined,
  level: 1,
  pendingSyncQueue: [] as PendingSyncItem[],
  progressMode: "demo" as ProgressMode,
  reviewStates: {} as Record<string, SrsCardState>,
  streakDays: 0,
  studiedMinutesToday: 0,
  syncStatus: "not_configured" as ProgressSyncStatus,
  totalStudyMinutes: 0,
  xp: 0
};

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function previousDayKey(dateKey: string) {
  const date = new Date(`${dateKey}T12:00:00.000Z`);
  date.setUTCDate(date.getUTCDate() - 1);
  return date.toISOString().slice(0, 10);
}

function levelFromXp(xp: number) {
  return Math.max(1, Math.floor(xp / 120) + 1);
}

function uniquePush(items: string[], item: string) {
  return items.includes(item) ? items : [...items, item];
}

function moduleProgress(moduleId: string, completedLessonIds: string[]) {
  const lessons = getLessonsByModule(moduleId);
  if (lessons.length === 0) {
    return 0;
  }

  const completedCount = lessons.filter((lesson) => completedLessonIds.includes(lesson.id)).length;
  return completedCount / lessons.length;
}

function nextLesson(completedLessonIds: string[]) {
  return localLessons.find((lesson) => !completedLessonIds.includes(lesson.id)) ?? localLessons[localLessons.length - 1];
}

function canOpenLesson(lessonId: string, completedLessonIds: string[]) {
  const lesson = localLessons.find((item) => item.id === lessonId);
  if (!lesson || lesson.moduleId !== moduleZeroId) {
    return false;
  }

  const moduleLessons = getLessonsByModule(lesson.moduleId);
  const index = moduleLessons.findIndex((item) => item.id === lessonId);

  if (index <= 0) {
    return true;
  }

  return completedLessonIds.includes(moduleLessons[index - 1].id);
}

function applyStudyActivity(state: LocalProgressState, minutes = 5) {
  const today = todayKey();
  const lastStudyDate = state.lastStudyDate;
  const streakDays =
    lastStudyDate === today
      ? state.streakDays
      : lastStudyDate === previousDayKey(today)
        ? state.streakDays + 1
        : 1;

  return {
    lastStudyDate: today,
    streakDays,
    studiedMinutesToday: lastStudyDate === today ? state.studiedMinutesToday + minutes : minutes,
    totalStudyMinutes: state.totalStudyMinutes + minutes
  };
}

function createPendingSyncItem(type: PendingSyncType, entityId?: string, payload?: Record<string, unknown>): PendingSyncItem {
  const createdAt = new Date().toISOString();

  return {
    createdAt,
    entityId,
    id: `${type}-${entityId ?? "all"}-${createdAt}`,
    payload,
    type
  };
}

function pendingStatusFor(mode: ProgressMode): ProgressSyncStatus {
  return mode === "cloud" ? "local" : mode === "demo" ? "not_configured" : "local";
}

function snapshotFromState(state: LocalProgressState): ProgressSnapshot {
  return {
    completedLessonIds: state.completedLessonIds,
    completedQuizIds: state.completedQuizIds,
    completedReviewSessions: state.completedReviewSessions,
    currentModuleId: state.currentModuleId,
    dailyGoalMinutes: state.dailyGoalMinutes,
    favoriteItems: state.favoriteItems,
    lastFlashcardRating: state.lastFlashcardRating,
    lastStudyDate: state.lastStudyDate,
    level: state.level,
    reviewStates: state.reviewStates,
    streakDays: state.streakDays,
    studiedMinutesToday: state.studiedMinutesToday,
    totalStudyMinutes: state.totalStudyMinutes,
    xp: state.xp
  };
}

export const useLocalProgressStore = create<LocalProgressState>()(
  persist(
    (set, get) => ({
      ...baseState,
      addXp: (amount) =>
        set((state) => {
          const xp = state.xp + amount;
          return {
            level: levelFromXp(xp),
            pendingSyncQueue: [...state.pendingSyncQueue, createPendingSyncItem("review", "manual-xp", { amount })],
            syncStatus: pendingStatusFor(state.progressMode),
            xp
          };
        }),
      clearPendingSyncQueue: () => set({ pendingSyncQueue: [] }),
      completeLesson: (lessonId, xpReward = 25) =>
        set((state) => {
          const alreadyCompleted = state.completedLessonIds.includes(lessonId);
          const completedLessonIds = uniquePush(state.completedLessonIds, lessonId);
          const next = nextLesson(completedLessonIds);
          const xp = alreadyCompleted ? state.xp : state.xp + xpReward;

          return {
            ...applyStudyActivity(state, 7),
            completedLessonIds,
            currentModuleId: next?.moduleId ?? state.currentModuleId,
            level: levelFromXp(xp),
            pendingSyncQueue: alreadyCompleted
              ? state.pendingSyncQueue
              : [...state.pendingSyncQueue, createPendingSyncItem("lesson", lessonId, { xpReward })],
            syncStatus: alreadyCompleted ? state.syncStatus : pendingStatusFor(state.progressMode),
            xp
          };
        }),
      completeQuiz: (quizId, lessonId, scorePercent = 0) =>
        set((state) => {
          const alreadyCompleted = state.completedQuizIds.includes(quizId);
          const completedQuizIds = uniquePush(state.completedQuizIds, quizId);
          const passed = scorePercent >= 0.6;
          const completedLessonIds = lessonId && passed ? uniquePush(state.completedLessonIds, lessonId) : state.completedLessonIds;
          const xp = alreadyCompleted ? state.xp : state.xp + (passed ? 20 : 8);
          const next = nextLesson(completedLessonIds);

          return {
            ...applyStudyActivity(state, 4),
            completedLessonIds,
            completedQuizIds,
            currentModuleId: next?.moduleId ?? state.currentModuleId,
            level: levelFromXp(xp),
            pendingSyncQueue: alreadyCompleted
              ? state.pendingSyncQueue
              : [...state.pendingSyncQueue, createPendingSyncItem("quiz", quizId, { lessonId, scorePercent })],
            syncStatus: alreadyCompleted ? state.syncStatus : pendingStatusFor(state.progressMode),
            xp
          };
        }),
      completeReviewSession: (rating) =>
        set((state) => {
          const xp = state.xp + 10;

          return {
            ...applyStudyActivity(state, 4),
            completedReviewSessions: state.completedReviewSessions + 1,
            lastFlashcardRating: rating,
            level: levelFromXp(xp),
            pendingSyncQueue: [...state.pendingSyncQueue, createPendingSyncItem("review", "flashcards", { rating })],
            syncStatus: pendingStatusFor(state.progressMode),
            xp
          };
        }),
      getModuleProgress: (moduleId) => moduleProgress(moduleId, get().completedLessonIds),
      getNextLesson: () => nextLesson(get().completedLessonIds),
      getSnapshot: () => snapshotFromState(get()),
      getDueFlashcardIds: (flashcardIds) => getDueFlashcardIds(flashcardIds, get().reviewStates ?? {}),
      isFavorite: (kind, id) => get().favoriteItems.some((item) => item.kind === kind && item.id === id),
      isFlashcardDue: (flashcardId) => isSrsDue((get().reviewStates ?? {})[flashcardId]),
      isLessonAvailable: (lessonId) => canOpenLesson(lessonId, get().completedLessonIds),
      markSynced: (syncedAt = new Date().toISOString()) =>
        set({
          lastSyncError: undefined,
          lastSyncedAt: syncedAt,
          pendingSyncQueue: [],
          progressMode: "cloud",
          syncStatus: "synced"
        }),
      markSyncError: (message) => set({ lastSyncError: message, syncStatus: "error" }),
      markStudyActivity: (minutes = 5) =>
        set((state) => ({
          ...applyStudyActivity(state, minutes),
          syncStatus: pendingStatusFor(state.progressMode)
        })),
      resetLocalProgress: () => set({ ...baseState, pendingSyncQueue: [createPendingSyncItem("reset", "local-progress")] }),
      reviewFlashcard: (flashcardId, rating) =>
        set((state) => {
          const reviewStates = state.reviewStates ?? {};

          return {
            lastFlashcardRating: rating,
            pendingSyncQueue: [...state.pendingSyncQueue, createPendingSyncItem("review", flashcardId, { rating })],
            reviewStates: {
              ...reviewStates,
              [flashcardId]: scheduleFlashcardReview(flashcardId, reviewStates[flashcardId], rating)
            },
            syncStatus: pendingStatusFor(state.progressMode)
          };
        }),
      setProgressMode: (mode) =>
        set({
          demoMode: mode === "demo",
          progressMode: mode,
          syncStatus: mode === "demo" ? "not_configured" : "local"
        }),
      setSyncStatus: (status) => set({ lastSyncError: status === "error" ? get().lastSyncError : undefined, syncStatus: status }),
      toggleFavorite: (kind, id) =>
        set((state) => {
          const exists = state.favoriteItems.some((item) => item.kind === kind && item.id === id);

          return {
            favoriteItems: exists
              ? state.favoriteItems.filter((item) => item.kind !== kind || item.id !== id)
              : [...state.favoriteItems, { id, kind }],
            pendingSyncQueue: [...state.pendingSyncQueue, createPendingSyncItem("favorite", id, { action: exists ? "remove" : "add", kind })],
            syncStatus: pendingStatusFor(state.progressMode)
          };
        })
    }),
    {
      name: "mandarim-do-zero-local-progress",
      storage: createJSONStorage(() => AsyncStorage)
    }
  )
);

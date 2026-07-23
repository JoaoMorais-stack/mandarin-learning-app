import type { DifficultyRating } from "@/types";

export type SrsCardState = {
  ease: number;
  flashcardId: string;
  intervalDays: number;
  lapses: number;
  lastRating?: DifficultyRating;
  lastReviewedAt?: string;
  nextReviewAt: string;
  repetitions: number;
};

const dayMs = 24 * 60 * 60 * 1000;
const tenMinutesMs = 10 * 60 * 1000;

function nextDateFrom(rating: DifficultyRating, reviewedAt: Date) {
  if (rating === "again") {
    return new Date(reviewedAt.getTime() + tenMinutesMs);
  }

  if (rating === "hard") {
    return new Date(reviewedAt.getTime() + dayMs);
  }

  if (rating === "medium") {
    return new Date(reviewedAt.getTime() + 3 * dayMs);
  }

  return new Date(reviewedAt.getTime() + 7 * dayMs);
}

function intervalFor(rating: DifficultyRating) {
  if (rating === "again") {
    return 0;
  }

  if (rating === "hard") {
    return 1;
  }

  if (rating === "medium") {
    return 3;
  }

  return 7;
}

function easeFor(previousEase: number, rating: DifficultyRating) {
  if (rating === "again") {
    return Math.max(1.3, previousEase - 0.25);
  }

  if (rating === "hard") {
    return Math.max(1.3, previousEase - 0.1);
  }

  if (rating === "easy") {
    return Math.min(3, previousEase + 0.15);
  }

  return previousEase;
}

export function createInitialSrsState(flashcardId: string, now = new Date()): SrsCardState {
  return {
    ease: 2.5,
    flashcardId,
    intervalDays: 0,
    lapses: 0,
    nextReviewAt: now.toISOString(),
    repetitions: 0
  };
}

export function scheduleSrsReview(previous: SrsCardState | undefined, rating: DifficultyRating, reviewedAt = new Date()): SrsCardState {
  const current = previous ?? createInitialSrsState("unknown", reviewedAt);
  const isLapse = rating === "again";

  return {
    ease: easeFor(current.ease, rating),
    flashcardId: current.flashcardId,
    intervalDays: intervalFor(rating),
    lapses: current.lapses + (isLapse ? 1 : 0),
    lastRating: rating,
    lastReviewedAt: reviewedAt.toISOString(),
    nextReviewAt: nextDateFrom(rating, reviewedAt).toISOString(),
    repetitions: isLapse ? 0 : current.repetitions + 1
  };
}

export function scheduleFlashcardReview(flashcardId: string, previous: SrsCardState | undefined, rating: DifficultyRating, reviewedAt = new Date()) {
  return {
    ...scheduleSrsReview(previous ?? createInitialSrsState(flashcardId, reviewedAt), rating, reviewedAt),
    flashcardId
  };
}

export function isSrsDue(state: SrsCardState | undefined, now = new Date()) {
  if (!state) {
    return true;
  }

  return new Date(state.nextReviewAt).getTime() <= now.getTime();
}

export function getDueFlashcardIds(flashcardIds: string[], states: Record<string, SrsCardState>, now = new Date()) {
  return flashcardIds.filter((flashcardId) => isSrsDue(states[flashcardId], now));
}

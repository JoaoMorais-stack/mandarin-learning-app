export {
  localCharacters as mockCharacters,
  localDailyReviewCount,
  localFlashcards as mockFlashcards,
  localLessons as mockLessons,
  localModules as mockModules,
  localPhrases as mockPhrases,
  localQuizQuestions as mockQuizQuestions,
  localVocabulary as mockVocabulary,
  mockUserProfile
} from "@/data/localContent";

export const mockReviewItems = [
  {
    dueAt: "2026-06-17T09:00:00.000Z",
    flashcardId: "flash-ren",
    id: "review-ren",
    intervalDays: 1,
    lastRating: "medium" as const
  },
  {
    dueAt: "2026-06-17T09:05:00.000Z",
    flashcardId: "flash-kou",
    id: "review-kou",
    intervalDays: 1,
    lastRating: "hard" as const
  }
];

export const mockDailyStats = {
  dailyGoalMinutes: 10,
  learnedHanzi: 8,
  learnedPhrases: 4,
  learnedWords: 9,
  level: 1,
  reviewDueCount: 5,
  streakDays: 0,
  studiedMinutesToday: 0,
  xp: 0
};


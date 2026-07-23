import { useQuery } from "@tanstack/react-query";

import {
  getCharacters,
  getFlashcards,
  getLessonById,
  getLessonsByModule,
  getModuleById,
  getModules,
  getPhrases,
  getQuestionsForQuiz,
  getQuizByIdOrLessonId,
  getQuizByLessonId,
  getSectionsByLesson,
  getVocabulary
} from "@/services/content/contentService";

const staleTime = 1000 * 60 * 5;

export const contentQueryKeys = {
  characters: ["content", "characters"] as const,
  flashcards: ["content", "flashcards"] as const,
  lesson: (lessonId?: string) => ["content", "lesson", lessonId] as const,
  lessonQuiz: (lessonId: string) => ["content", "lesson-quiz", lessonId] as const,
  lessonSections: (lessonId: string) => ["content", "lesson-sections", lessonId] as const,
  lessons: (moduleId: string) => ["content", "lessons", moduleId] as const,
  module: (moduleId?: string) => ["content", "module", moduleId] as const,
  modules: ["content", "modules"] as const,
  phrases: ["content", "phrases"] as const,
  quiz: (quizId?: string) => ["content", "quiz", quizId] as const,
  quizQuestions: (quizId: string) => ["content", "quiz-questions", quizId] as const,
  vocabulary: ["content", "vocabulary"] as const
};

export function useModules() {
  return useQuery({ queryFn: getModules, queryKey: contentQueryKeys.modules, staleTime });
}

export function useModule(moduleId?: string) {
  return useQuery({ enabled: Boolean(moduleId), queryFn: () => getModuleById(moduleId), queryKey: contentQueryKeys.module(moduleId), staleTime });
}

export function useLessons(moduleId?: string) {
  return useQuery({
    enabled: Boolean(moduleId),
    queryFn: () => getLessonsByModule(moduleId ?? ""),
    queryKey: contentQueryKeys.lessons(moduleId ?? ""),
    staleTime
  });
}

export function useLesson(lessonId?: string) {
  return useQuery({ enabled: Boolean(lessonId), queryFn: () => getLessonById(lessonId), queryKey: contentQueryKeys.lesson(lessonId), staleTime });
}

export function useLessonSections(lessonId?: string) {
  return useQuery({
    enabled: Boolean(lessonId),
    queryFn: () => getSectionsByLesson(lessonId ?? ""),
    queryKey: contentQueryKeys.lessonSections(lessonId ?? ""),
    staleTime
  });
}

export function useLessonQuiz(lessonId?: string) {
  return useQuery({
    enabled: Boolean(lessonId),
    queryFn: () => getQuizByLessonId(lessonId ?? ""),
    queryKey: contentQueryKeys.lessonQuiz(lessonId ?? ""),
    staleTime
  });
}

export function useQuiz(quizId?: string) {
  return useQuery({ enabled: Boolean(quizId), queryFn: () => getQuizByIdOrLessonId(quizId), queryKey: contentQueryKeys.quiz(quizId), staleTime });
}

export function useQuizQuestions(quizId?: string) {
  return useQuery({
    enabled: Boolean(quizId),
    queryFn: () => getQuestionsForQuiz(quizId ?? ""),
    queryKey: contentQueryKeys.quizQuestions(quizId ?? ""),
    staleTime
  });
}

export function useCharacters() {
  return useQuery({ queryFn: getCharacters, queryKey: contentQueryKeys.characters, staleTime });
}

export function useVocabulary() {
  return useQuery({ queryFn: getVocabulary, queryKey: contentQueryKeys.vocabulary, staleTime });
}

export function usePhrases() {
  return useQuery({ queryFn: getPhrases, queryKey: contentQueryKeys.phrases, staleTime });
}

export function useFlashcards() {
  return useQuery({ queryFn: getFlashcards, queryKey: contentQueryKeys.flashcards, staleTime });
}

import {
  getLessonById as getLocalLessonById,
  getLessonsByModule as getLocalLessonsByModule,
  getModuleById as getLocalModuleById,
  getQuestionsForQuiz as getLocalQuestionsForQuiz,
  getQuizByIdOrLessonId as getLocalQuizByIdOrLessonId,
  getQuizForLesson as getLocalQuizForLesson,
  getSectionsByLesson as getLocalSectionsByLesson,
  localCharacters,
  localFlashcards,
  localLessonSections,
  localLessons,
  localModules,
  localPhrases,
  localQuizQuestions,
  localQuizzes,
  localVocabulary
} from "@/data/localContent";
import { getSupabaseClient, isSupabaseConfigured } from "@/services/supabase/client";
import type { Character, Flashcard, Lesson, LessonSection, Module, Phrase, Quiz, QuizQuestion, VocabularyItem } from "@/types";

export type ContentSource = "local" | "supabase";

export type ContentResponse<T> = {
  data: T;
  source: ContentSource;
  warning?: string;
};

type ContentRow = Record<string, unknown>;

const notConfiguredMessage = "Supabase nao configurado; usando conteudo local do app.";

function isRow(value: unknown): value is ContentRow {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

function rowsFrom(data: unknown): ContentRow[] {
  return Array.isArray(data) ? data.filter(isRow) : [];
}

function text(row: ContentRow, key: string, fallback = "") {
  const value = row[key];
  return typeof value === "string" && value.length > 0 ? value : fallback;
}

function numberValue(row: ContentRow, key: string, fallback = 0) {
  const value = row[key];
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function booleanValue(row: ContentRow, key: string, fallback = false) {
  const value = row[key];
  return typeof value === "boolean" ? value : fallback;
}

function stringArray(row: ContentRow, key: string) {
  const value = row[key];

  if (Array.isArray(value)) {
    return value.filter((item): item is string => typeof item === "string");
  }

  if (typeof value === "string" && value.length > 0) {
    return value.split(",").map((item) => item.trim()).filter(Boolean);
  }

  return [];
}

function recordValue(row: ContentRow, key: string) {
  const value = row[key];
  return isRow(value) ? value : undefined;
}

function relationSlug(row: ContentRow, relation: string) {
  const value = row[relation];

  if (isRow(value)) {
    return text(value, "slug");
  }

  if (Array.isArray(value) && isRow(value[0])) {
    return text(value[0], "slug");
  }

  return undefined;
}

function idFrom(row: ContentRow) {
  return text(row, "slug", text(row, "id"));
}

function isEmptyPayload(value: unknown) {
  return value == null || (Array.isArray(value) && value.length === 0);
}

function getClientOrThrow() {
  const client = getSupabaseClient();

  if (!client || !isSupabaseConfigured) {
    throw new Error(notConfiguredMessage);
  }

  return client;
}

async function withFallback<T>(remote: () => Promise<T>, local: () => T): Promise<ContentResponse<T>> {
  if (!isSupabaseConfigured) {
    return { data: local(), source: "local", warning: notConfiguredMessage };
  }

  try {
    const data = await remote();

    if (isEmptyPayload(data)) {
      throw new Error("Conteudo remoto vazio.");
    }

    return { data, source: "supabase" };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Falha ao carregar conteudo remoto.";
    return { data: local(), source: "local", warning: `Usando conteudo local. ${message}` };
  }
}

function mapModule(row: ContentRow): Module {
  const orderIndex = numberValue(row, "order_index");

  return {
    contentStatus: text(row, "status", "published") as Module["contentStatus"],
    contentVersion: text(row, "content_version") || undefined,
    description: text(row, "description"),
    estimatedMinutes: numberValue(row, "estimated_minutes", 8),
    focusAreas: stringArray(row, "focus_areas"),
    id: idFrom(row),
    lessonCount: numberValue(row, "lesson_count", 0),
    objective: text(row, "objective") || undefined,
    orderIndex,
    progress: 0,
    publishedAt: text(row, "published_at") || undefined,
    slug: text(row, "slug") || undefined,
    status: orderIndex === 0 ? "in_progress" : "locked",
    tagline: text(row, "tagline", "Linha Clara"),
    title: text(row, "title", "Modulo")
  };
}

function mapLesson(row: ContentRow, fallbackModuleId?: string): Lesson {
  return {
    characterIds: stringArray(row, "character_ids"),
    contentStatus: text(row, "status", "published") as Lesson["contentStatus"],
    contentVersion: text(row, "content_version") || undefined,
    estimatedMinutes: numberValue(row, "estimated_minutes", 7),
    id: idFrom(row),
    moduleId: relationSlug(row, "modules") ?? text(row, "module_slug", fallbackModuleId ?? text(row, "module_id")),
    objective: text(row, "objective", text(row, "summary")),
    orderIndex: numberValue(row, "order_index"),
    phraseIds: stringArray(row, "phrase_ids"),
    progress: 0,
    slug: text(row, "slug") || undefined,
    status: "available",
    summary: text(row, "summary", text(row, "description")),
    title: text(row, "title", "Licao"),
    vocabularyIds: stringArray(row, "vocabulary_ids"),
    xpReward: numberValue(row, "xp_reward", 25)
  };
}

function mapSection(row: ContentRow, fallbackLessonId?: string): LessonSection {
  return {
    bodyPtbr: text(row, "body_ptbr", text(row, "body")),
    content: recordValue(row, "content"),
    id: idFrom(row),
    isRequired: booleanValue(row, "is_required", true),
    lessonId: relationSlug(row, "lessons") ?? text(row, "lesson_slug", fallbackLessonId ?? text(row, "lesson_id")),
    orderIndex: numberValue(row, "order_index"),
    sectionType: text(row, "section_type", "explanation") as LessonSection["sectionType"],
    status: text(row, "status", "published") as LessonSection["status"],
    title: text(row, "title", "Conteudo")
  };
}

function mapQuiz(row: ContentRow, fallbackLessonId?: string): Quiz {
  return {
    description: text(row, "description") || undefined,
    id: idFrom(row),
    lessonId: (relationSlug(row, "lessons") ?? text(row, "lesson_slug", fallbackLessonId ?? text(row, "lesson_id"))) || undefined,
    moduleId: (relationSlug(row, "modules") ?? text(row, "module_slug", text(row, "module_id"))) || undefined,
    orderIndex: numberValue(row, "order_index"),
    passingScore: numberValue(row, "passing_score", 70),
    slug: text(row, "slug") || undefined,
    status: text(row, "status", "published") as Quiz["status"],
    title: text(row, "title", "Quiz")
  };
}

function mapQuestion(row: ContentRow, fallbackQuizId?: string): QuizQuestion {
  return {
    correctAnswer: row.correct_answer,
    correctOptionIndex: numberValue(row, "correct_option_index"),
    difficulty: text(row, "difficulty") as QuizQuestion["difficulty"],
    explanationPt: text(row, "explanation_pt", text(row, "explanation")) || undefined,
    helperText: text(row, "helper_text") || undefined,
    id: idFrom(row),
    lessonId: relationSlug(row, "lessons") ?? text(row, "lesson_slug", text(row, "lesson_id")),
    options: stringArray(row, "options"),
    orderIndex: numberValue(row, "order_index"),
    prompt: text(row, "prompt", "Pergunta"),
    questionType: text(row, "question_type", "multiple_choice") as QuizQuestion["questionType"],
    quizId: relationSlug(row, "quizzes") ?? text(row, "quiz_slug", fallbackQuizId ?? text(row, "quiz_id")),
    slug: text(row, "slug") || undefined,
    status: text(row, "status", "published") as QuizQuestion["status"]
  };
}

function mapCharacter(row: ContentRow): Character {
  return {
    hanzi: text(row, "hanzi", text(row, "symbol")),
    hskLevel: numberValue(row, "hsk_level") || undefined,
    id: idFrom(row),
    level: text(row, "level") || undefined,
    meaningPt: text(row, "meaning_pt", text(row, "meaning")),
    notesPt: text(row, "notes_pt") || undefined,
    pinyin: text(row, "pinyin"),
    radical: text(row, "radical") || undefined,
    radicalId: text(row, "radical_id") || undefined,
    slug: text(row, "slug") || undefined,
    status: text(row, "status", "published") as Character["status"],
    strokeCount: numberValue(row, "stroke_count") || undefined,
    tags: stringArray(row, "tags")
  };
}

function mapVocabulary(row: ContentRow): VocabularyItem {
  return {
    examplePt: text(row, "example_pt", text(row, "example")),
    hanzi: text(row, "hanzi"),
    hskLevel: numberValue(row, "hsk_level") || undefined,
    id: idFrom(row),
    level: text(row, "level") || undefined,
    meaningPt: text(row, "meaning_pt", text(row, "meaning")),
    pinyin: text(row, "pinyin"),
    slug: text(row, "slug") || undefined,
    status: text(row, "status", "published") as VocabularyItem["status"],
    tags: stringArray(row, "tags")
  };
}

function mapPhrase(row: ContentRow): Phrase {
  return {
    hanzi: text(row, "hanzi"),
    id: idFrom(row),
    level: text(row, "level") || undefined,
    notePt: text(row, "note_pt", text(row, "note")) || undefined,
    pinyin: text(row, "pinyin"),
    slug: text(row, "slug") || undefined,
    status: text(row, "status", "published") as Phrase["status"],
    tags: stringArray(row, "tags"),
    translationPt: text(row, "translation_pt", text(row, "translation"))
  };
}

function mapFlashcard(row: ContentRow): Flashcard {
  return {
    back: text(row, "back"),
    cardType: text(row, "card_type") as Flashcard["cardType"],
    explanationPt: text(row, "explanation_pt") || undefined,
    front: text(row, "front"),
    hintPt: text(row, "hint_pt") || undefined,
    id: idFrom(row),
    pinyin: text(row, "pinyin") || undefined,
    slug: text(row, "slug") || undefined,
    status: text(row, "status", "published") as Flashcard["status"],
    tags: stringArray(row, "tags"),
    targetId: text(row, "target_id") || undefined,
    targetType: text(row, "target_type") as Flashcard["targetType"],
    type: text(row, "type", "concept") as Flashcard["type"]
  };
}

async function fetchModuleRowBySlug(moduleId: string) {
  const client = getClientOrThrow();
  const { data, error } = await client.from("modules").select("*").eq("slug", moduleId).maybeSingle();

  if (error) {
    throw error;
  }

  if (!isRow(data)) {
    throw new Error("Modulo remoto nao encontrado.");
  }

  return data;
}

async function fetchLessonRowBySlug(lessonId: string) {
  const client = getClientOrThrow();
  const { data, error } = await client.from("lessons").select("*, modules(slug)").eq("slug", lessonId).maybeSingle();

  if (error) {
    throw error;
  }

  if (!isRow(data)) {
    throw new Error("Licao remota nao encontrada.");
  }

  return data;
}

async function fetchQuizRowBySlug(quizId: string) {
  const client = getClientOrThrow();
  const { data, error } = await client.from("quizzes").select("*, lessons(slug), modules(slug)").eq("slug", quizId).maybeSingle();

  if (error) {
    throw error;
  }

  if (!isRow(data)) {
    throw new Error("Quiz remoto nao encontrado.");
  }

  return data;
}

export async function getModules() {
  return withFallback(
    async () => {
      const client = getClientOrThrow();
      const { data, error } = await client.from("modules").select("*").eq("status", "published").order("order_index", { ascending: true });

      if (error) {
        throw error;
      }

      return rowsFrom(data).map(mapModule);
    },
    () => localModules
  );
}

export async function getModuleById(moduleId?: string) {
  return withFallback(
    async () => {
      if (!moduleId) {
        throw new Error("Modulo sem identificador.");
      }

      return mapModule(await fetchModuleRowBySlug(moduleId));
    },
    () => getLocalModuleById(moduleId)
  );
}

export async function getLessonsByModule(moduleId: string) {
  return withFallback(
    async () => {
      const client = getClientOrThrow();
      const moduleRow = await fetchModuleRowBySlug(moduleId);
      const { data, error } = await client
        .from("lessons")
        .select("*")
        .eq("module_id", text(moduleRow, "id"))
        .eq("status", "published")
        .order("order_index", { ascending: true });

      if (error) {
        throw error;
      }

      return rowsFrom(data).map((row) => mapLesson(row, moduleId));
    },
    () => getLocalLessonsByModule(moduleId)
  );
}

export async function getLessonById(lessonId?: string) {
  return withFallback(
    async () => {
      if (!lessonId) {
        throw new Error("Licao sem identificador.");
      }

      return mapLesson(await fetchLessonRowBySlug(lessonId));
    },
    () => getLocalLessonById(lessonId)
  );
}

export async function getSectionsByLesson(lessonId: string) {
  return withFallback(
    async () => {
      const client = getClientOrThrow();
      const lessonRow = await fetchLessonRowBySlug(lessonId);
      const { data, error } = await client
        .from("lesson_sections")
        .select("*")
        .eq("lesson_id", text(lessonRow, "id"))
        .eq("status", "published")
        .order("order_index", { ascending: true });

      if (error) {
        throw error;
      }

      return rowsFrom(data).map((row) => mapSection(row, lessonId));
    },
    () => getLocalSectionsByLesson(lessonId)
  );
}

export async function getQuizByLessonId(lessonId: string) {
  return withFallback(
    async () => {
      const client = getClientOrThrow();
      const lessonRow = await fetchLessonRowBySlug(lessonId);
      const { data, error } = await client.from("quizzes").select("*").eq("lesson_id", text(lessonRow, "id")).eq("status", "published").maybeSingle();

      if (error) {
        throw error;
      }

      if (!isRow(data)) {
        throw new Error("Quiz remoto nao encontrado para a licao.");
      }

      return mapQuiz(data, lessonId);
    },
    () => getLocalQuizForLesson(lessonId)
  );
}

export async function getQuizByIdOrLessonId(id?: string) {
  return withFallback(
    async () => {
      if (!id) {
        throw new Error("Quiz sem identificador.");
      }

      try {
        return mapQuiz(await fetchQuizRowBySlug(id));
      } catch {
        const response = await getQuizByLessonId(id);

        if (!response.data) {
          throw new Error("Quiz remoto nao encontrado.");
        }

        return response.data;
      }
    },
    () => getLocalQuizByIdOrLessonId(id)
  );
}

export async function getQuestionsForQuiz(quizId: string) {
  return withFallback(
    async () => {
      const client = getClientOrThrow();
      const quizRow = await fetchQuizRowBySlug(quizId);
      const { data, error } = await client
        .from("quiz_questions")
        .select("*")
        .eq("quiz_id", text(quizRow, "id"))
        .eq("status", "published")
        .order("order_index", { ascending: true });

      if (error) {
        throw error;
      }

      return rowsFrom(data).map((row) => mapQuestion(row, quizId));
    },
    () => getLocalQuestionsForQuiz(quizId)
  );
}

export async function getCharacters() {
  return withFallback(
    async () => {
      const client = getClientOrThrow();
      const { data, error } = await client.from("characters").select("*").eq("status", "published").order("order_index", { ascending: true });

      if (error) {
        throw error;
      }

      return rowsFrom(data).map(mapCharacter);
    },
    () => localCharacters
  );
}

export async function getVocabulary() {
  return withFallback(
    async () => {
      const client = getClientOrThrow();
      const { data, error } = await client.from("vocabulary_items").select("*").eq("status", "published").order("order_index", { ascending: true });

      if (error) {
        throw error;
      }

      return rowsFrom(data).map(mapVocabulary);
    },
    () => localVocabulary
  );
}

export async function getPhrases() {
  return withFallback(
    async () => {
      const client = getClientOrThrow();
      const { data, error } = await client.from("phrases").select("*").eq("status", "published").order("order_index", { ascending: true });

      if (error) {
        throw error;
      }

      return rowsFrom(data).map(mapPhrase);
    },
    () => localPhrases
  );
}

export async function getFlashcards() {
  return withFallback(
    async () => {
      const client = getClientOrThrow();
      const { data, error } = await client.from("flashcards").select("*").eq("status", "published").order("order_index", { ascending: true });

      if (error) {
        throw error;
      }

      return rowsFrom(data).map(mapFlashcard);
    },
    () => localFlashcards
  );
}

export function getLocalLearningContent() {
  return {
    characters: localCharacters,
    flashcards: localFlashcards,
    lessonSections: localLessonSections,
    lessons: localLessons,
    modules: localModules,
    phrases: localPhrases,
    quizQuestions: localQuizQuestions,
    quizzes: localQuizzes,
    vocabulary: localVocabulary
  };
}

export function getMockLearningContent() {
  return {
    ...getLocalLearningContent(),
    reviewItems: []
  };
}

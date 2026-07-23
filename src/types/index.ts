export type ThemeMode = "system" | "light" | "dark";

export type ContentStatus = "draft" | "reviewed" | "published" | "archived";

export type LessonStatus = "locked" | "available" | "in_progress" | "completed";

export type LearningStatus = LessonStatus | "review";

export type DifficultyRating = "again" | "hard" | "medium" | "easy";

export type LessonSectionType =
  | "intro"
  | "explanation"
  | "example"
  | "common_mistake"
  | "mini_exercise"
  | "summary"
  | "quiz_link"
  | "audio_practice";

export type QuizQuestionType =
  | "multiple_choice"
  | "true_false"
  | "concept_match"
  | "fill_blank"
  | "listening"
  | "ordering";

export type ContentEntityType =
  | "module"
  | "lesson"
  | "lesson_section"
  | "character"
  | "radical"
  | "vocabulary"
  | "phrase"
  | "grammar_point"
  | "quiz"
  | "quiz_question"
  | "flashcard"
  | "audio_asset"
  | "concept";

export type FlashcardType =
  | "character"
  | "vocabulary"
  | "phrase"
  | "grammar"
  | "listening"
  | "concept";

export type FlashcardCardType =
  | "concept"
  | "hanzi_to_meaning"
  | "meaning_to_hanzi"
  | "hanzi_to_pinyin"
  | "phrase_to_translation"
  | "pinyin_to_meaning"
  | "listening";

export type AuthUser = {
  id: string;
  email: string;
  displayName?: string;
};

export type AuthSession = {
  accessToken: string;
  refreshToken?: string;
  expiresAt?: number;
  user: AuthUser | null;
};

export type AuthState = {
  error: string | null;
  isAuthenticated: boolean;
  isConfigured: boolean;
  isLoading: boolean;
  session: AuthSession | null;
  user: AuthUser | null;
};

export type SignInInput = {
  email: string;
  password: string;
};

export type SignUpInput = {
  displayName: string;
  email: string;
  password: string;
};

export type AuthContextValue = AuthState & {
  resetPassword: (email: string) => Promise<{ ok: boolean; message?: string }>;
  signIn: (input: SignInInput) => Promise<{ ok: boolean; message?: string; session?: AuthSession | null }>;
  signOut: () => Promise<{ ok: boolean; message?: string }>;
  signUp: (
    input: SignUpInput
  ) => Promise<{ ok: boolean; message?: string; needsEmailConfirmation?: boolean; session?: AuthSession | null }>;
};

export type UserProfile = {
  id: string;
  email: string;
  displayName: string;
  avatarUrl?: string;
  dailyGoalMinutes: number;
  themeMode: ThemeMode;
  preferredLanguage?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type UserProgress = {
  id?: string;
  userId: string;
  xp: number;
  level: number;
  streakDays: number;
  lastStudyDate?: string;
  totalStudySeconds: number;
  completedLessonsCount: number;
  completedModulesCount: number;
  learnedCharactersCount: number;
  learnedVocabularyCount: number;
  learnedPhrasesCount: number;
  createdAt?: string;
  updatedAt?: string;
};

export type Module = {
  id: string;
  slug?: string;
  title: string;
  description: string;
  objective?: string;
  tagline: string;
  orderIndex: number;
  prerequisiteModuleId?: string;
  progress: number;
  status: LearningStatus;
  contentStatus?: ContentStatus;
  lessonCount: number;
  estimatedMinutes: number;
  focusAreas: string[];
  contentVersion?: string;
  publishedAt?: string;
};

export type Lesson = {
  id: string;
  moduleId: string;
  slug?: string;
  title: string;
  objective: string;
  summary: string;
  estimatedMinutes: number;
  xpReward?: number;
  orderIndex?: number;
  progress: number;
  status: LessonStatus;
  contentStatus?: ContentStatus;
  characterIds: string[];
  vocabularyIds: string[];
  phraseIds: string[];
  contentVersion?: string;
};

export type LessonSection = {
  id: string;
  lessonId: string;
  sectionType: LessonSectionType;
  title: string;
  bodyPtbr: string;
  orderIndex: number;
  content?: Record<string, unknown>;
  isRequired: boolean;
  status: ContentStatus;
};

export type Radical = {
  id: string;
  slug?: string;
  symbol: string;
  variants: string[];
  meaningPt: string;
  notesPt?: string;
  orderIndex?: number;
  status?: ContentStatus;
};

export type Character = {
  id: string;
  slug?: string;
  hanzi: string;
  pinyin: string;
  meaningPt: string;
  radical?: string;
  radicalId?: string;
  strokeCount?: number;
  hskLevel?: number;
  level?: string;
  tags?: string[];
  notesPt?: string;
  status?: ContentStatus;
};

export type VocabularyItem = {
  id: string;
  slug?: string;
  hanzi: string;
  pinyin: string;
  meaningPt: string;
  examplePt: string;
  hskLevel?: number;
  level?: string;
  tags: string[];
  status?: ContentStatus;
};

export type Phrase = {
  id: string;
  slug?: string;
  hanzi: string;
  pinyin: string;
  translationPt: string;
  notePt?: string;
  level?: string;
  tags?: string[];
  status?: ContentStatus;
};

export type GrammarPoint = {
  id: string;
  slug?: string;
  title: string;
  pattern?: string;
  explanationPt: string;
  examples: Record<string, string>[];
  level?: string;
  tags?: string[];
  status?: ContentStatus;
};

export type Quiz = {
  id: string;
  lessonId?: string;
  moduleId?: string;
  slug?: string;
  title: string;
  description?: string;
  orderIndex: number;
  passingScore: number;
  status: ContentStatus;
};

export type QuizQuestion = {
  id: string;
  lessonId: string;
  quizId?: string;
  slug?: string;
  questionType?: QuizQuestionType;
  prompt: string;
  helperText?: string;
  options: string[];
  correctOptionIndex: number;
  correctAnswer?: unknown;
  explanationPt?: string;
  difficulty?: "easy" | "medium" | "hard";
  orderIndex?: number;
  status?: ContentStatus;
};

export type Flashcard = {
  id: string;
  slug?: string;
  front: string;
  back: string;
  pinyin?: string;
  type: FlashcardType;
  cardType?: FlashcardCardType;
  targetType?: ContentEntityType;
  targetId?: string;
  hintPt?: string;
  explanationPt?: string;
  tags?: string[];
  status?: ContentStatus;
};

export type ReviewItem = {
  id: string;
  userId?: string;
  flashcardId: string;
  dueAt: string;
  intervalDays: number;
  easeFactor?: number;
  repetitionCount?: number;
  lapses?: number;
  lastRating?: DifficultyRating;
  lastReviewedAt?: string;
};

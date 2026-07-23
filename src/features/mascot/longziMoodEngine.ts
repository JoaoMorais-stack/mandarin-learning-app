import { approvedLongziMascotVariants, type LongziMascotVariant } from "@/components/illustrations/LongziMascotImage";

type HomeMoodInput = {
  completedLessonsCount: number;
  moduleProgress: number;
  reviewCount: number;
};

type QuizMoodInput = {
  isCorrect?: boolean;
  scorePercent?: number;
  state: "answer" | "result";
};

type CultureTopic = "flag" | "lantern" | "calligraphy" | "tea" | "greatWall" | "festival" | "tones" | "hanzi" | "vocabulary";

function stableIndex(key: string, length: number) {
  const total = key.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return total % length;
}

function stablePick(key: string, variants: LongziMascotVariant[]) {
  const approved = variants.filter(isApprovedLongziVariant);
  const safeVariants = approved.length > 0 ? approved : (["welcome"] as LongziMascotVariant[]);
  return safeVariants[stableIndex(key, safeVariants.length)];
}

export function isApprovedLongziVariant(variant: LongziMascotVariant) {
  return approvedLongziMascotVariants.includes(variant);
}

export function safeLongziVariant(variant: LongziMascotVariant, fallback: LongziMascotVariant = "welcome") {
  return isApprovedLongziVariant(variant) ? variant : fallback;
}

export function getWelcomeLongziVariant(date = new Date()): LongziMascotVariant {
  const hour = date.getHours();

  if (hour < 5) {
    return safeLongziVariant("homeLateNight");
  }

  if (hour < 12) {
    return safeLongziVariant("welcome");
  }

  if (hour < 18) {
    return safeLongziVariant("homeGreeting");
  }

  if (hour < 23) {
    return safeLongziVariant("homeNight");
  }

  return safeLongziVariant("homeLateNight");
}

export function getHomeLongziVariants(input: HomeMoodInput) {
  const hero = getWelcomeLongziVariant();

  if (input.completedLessonsCount === 0) {
    return { contextual: "dashboardEmpty" as LongziMascotVariant, hero };
  }

  if (input.reviewCount > 0) {
    return { contextual: "homeReview" as LongziMascotVariant, hero };
  }

  if (input.moduleProgress >= 0.5) {
    return { contextual: "dashboardProud" as LongziMascotVariant, hero };
  }

  return { contextual: "homeNextLesson" as LongziMascotVariant, hero };
}

export function getLessonLongziVariant(context: "header" | "tip" | "mistake" | "hanzi" | "summary" | "complete", key = "lesson") {
  if (context === "mistake") {
    return stablePick(key, ["commonMistake", "quizError"]);
  }

  if (context === "hanzi") {
    return safeLongziVariant("hanzi");
  }

  if (context === "summary" || context === "complete") {
    return stablePick(key, ["lessonComplete", "proud", "encouraging"]);
  }

  if (context === "tip") {
    return safeLongziVariant("lessonTip");
  }

  return safeLongziVariant("lessonGuide");
}

export function getQuizLongziVariant(input: QuizMoodInput): LongziMascotVariant {
  if (input.state === "answer") {
    return input.isCorrect ? safeLongziVariant("quizSuccess") : stablePick("quiz-error", ["quizError", "thinking"]);
  }

  const scorePercent = input.scorePercent ?? 0;

  if (scorePercent >= 0.8) {
    return safeLongziVariant("dashboardProud");
  }

  if (scorePercent >= 0.6) {
    return safeLongziVariant("quizEncourage");
  }

  return safeLongziVariant("sad");
}

export function getReviewLongziVariant(phase: "start" | "flashcard" | "done") {
  if (phase === "done") {
    return safeLongziVariant("reviewDone");
  }

  if (phase === "flashcard") {
    return safeLongziVariant("flashcard");
  }

  return safeLongziVariant("reviewStart");
}

export function getCultureLongziVariant(topic: CultureTopic): LongziMascotVariant {
  const map: Record<CultureTopic, LongziMascotVariant> = {
    calligraphy: "calligraphy",
    festival: "festival",
    flag: "cultureFlag",
    greatWall: "greatWall",
    hanzi: "hanzi",
    lantern: "lantern",
    tea: "tea",
    tones: "tones",
    vocabulary: "vocabulary"
  };

  return safeLongziVariant(map[topic], "cultureFlag");
}

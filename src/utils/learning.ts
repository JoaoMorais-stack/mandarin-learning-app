import type { LessonStatus, LearningStatus } from "@/types";

export function clampProgress(value: number) {
  return Math.max(0, Math.min(1, value));
}

export function formatPercent(value: number) {
  return `${Math.round(clampProgress(value) * 100)}%`;
}

export function formatEstimatedMinutes(minutes: number) {
  return `${minutes} min`;
}

export function formatXp(xp: number) {
  return `${xp} XP`;
}

export function getLessonStatusLabel(status: LessonStatus) {
  const labels: Record<LessonStatus, string> = {
    locked: "Bloqueada",
    available: "Disponivel",
    in_progress: "Em andamento",
    completed: "Concluida"
  };

  return labels[status];
}

export function getLearningStatusLabel(status: LearningStatus) {
  if (status === "review") {
    return "Revisao";
  }

  return getLessonStatusLabel(status);
}

export function getGreeting(date = new Date()) {
  const hour = date.getHours();

  if (hour < 12) {
    return "Bom dia";
  }

  if (hour < 18) {
    return "Boa tarde";
  }

  return "Boa noite";
}

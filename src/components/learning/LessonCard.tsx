import { CheckCircle2, Clock3, Lock, PlayCircle, Sparkles } from "lucide-react-native";
import { View } from "react-native";

import { AppCard } from "@/components/base/AppCard";
import { AppText } from "@/components/base/AppText";
import { Badge } from "@/components/base/Badge";
import { ProgressBar } from "@/components/base/ProgressBar";
import { useTheme } from "@/theme/theme";
import type { Lesson } from "@/types";
import { getLessonStatusLabel } from "@/utils/learning";

type LessonCardProps = {
  lesson: Lesson;
  onPress?: () => void;
};

export function LessonCard({ lesson, onPress }: LessonCardProps) {
  const theme = useTheme();
  const isLocked = lesson.status === "locked";
  const StatusIcon = lesson.status === "completed" ? CheckCircle2 : lesson.status === "in_progress" ? PlayCircle : isLocked ? Lock : Sparkles;
  const badgeVariant = lesson.status === "completed" ? "success" : isLocked ? "locked" : lesson.status === "in_progress" ? "info" : "accent";
  const tone = lesson.status === "completed" ? "achievement" : lesson.status === "in_progress" ? "hero" : "lesson";

  return (
    <AppCard onPress={onPress} tone={isLocked ? "default" : tone}>
      <View style={{ alignItems: "flex-start", flexDirection: "row", gap: theme.spacing.md }}>
        <View
          style={{
            alignItems: "center",
            backgroundColor: isLocked ? theme.colors.surfaceElevated : theme.colors.hanziHighlight,
            borderRadius: theme.radii.lg,
            height: 46,
            justifyContent: "center",
            width: 46
          }}
        >
          <StatusIcon size={22} color={isLocked ? theme.colors.textMuted : theme.colors.seal} />
        </View>
        <View style={{ flex: 1, gap: theme.spacing.sm }}>
          <View style={{ alignItems: "center", flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.sm }}>
            <Badge label={getLessonStatusLabel(lesson.status)} variant={badgeVariant} />
            {lesson.xpReward ? <Badge label={`${lesson.xpReward} XP`} variant="warning" /> : null}
          </View>
          <AppText variant="sectionTitle">{lesson.title}</AppText>
          <AppText color="secondary">{lesson.objective}</AppText>
          <AppText variant="caption" color="muted">{lesson.summary}</AppText>
        </View>
      </View>
      <View style={{ alignItems: "center", flexDirection: "row", gap: theme.spacing.sm }}>
        <Clock3 size={16} color={theme.colors.textMuted} />
        <AppText variant="caption" color="muted">{lesson.estimatedMinutes} min</AppText>
      </View>
      <ProgressBar value={lesson.progress} showPercent />
    </AppCard>
  );
}


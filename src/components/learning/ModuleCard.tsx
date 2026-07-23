import { CheckCircle2, Lock, Map, PlayCircle } from "lucide-react-native";
import { View } from "react-native";

import { AppCard } from "@/components/base/AppCard";
import { AppText } from "@/components/base/AppText";
import { Badge } from "@/components/base/Badge";
import { ProgressBar } from "@/components/base/ProgressBar";
import { BrushStroke, HanziPattern } from "@/components/illustrations";
import { useTheme } from "@/theme/theme";
import type { Module } from "@/types";
import { formatEstimatedMinutes, getLearningStatusLabel } from "@/utils/learning";

type ModuleCardProps = {
  module: Module;
  onPress?: () => void;
};

export function ModuleCard({ module, onPress }: ModuleCardProps) {
  const theme = useTheme();
  const isLocked = module.status === "locked";
  const StatusIcon = module.status === "completed" ? CheckCircle2 : module.status === "in_progress" ? PlayCircle : isLocked ? Lock : Map;
  const badgeVariant = module.status === "completed" ? "success" : isLocked ? "locked" : "info";
  const cardTone = module.status === "in_progress" ? "hero" : module.status === "completed" ? "achievement" : isLocked ? "default" : "cool";

  return (
    <AppCard onPress={onPress} tone={cardTone}>
      <View style={{ alignItems: "flex-start", flexDirection: "row", gap: theme.spacing.md }}>
        <View
          style={{
            alignItems: "center",
            backgroundColor: isLocked ? theme.colors.surfaceElevated : theme.colors.primarySoft,
            borderColor: isLocked ? theme.colors.border : theme.colors.primarySoft,
            borderRadius: theme.radii.lg,
            borderWidth: 1,
            height: 48,
            justifyContent: "center",
            width: 48
          }}
        >
          <StatusIcon size={23} color={isLocked ? theme.colors.textMuted : theme.colors.primary} />
        </View>
        <View style={{ flex: 1, gap: theme.spacing.sm }}>
          <View style={{ alignItems: "center", flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.sm }}>
            <Badge label={`Modulo ${module.orderIndex}`} variant={module.status === "in_progress" ? "accent" : "default"} />
            <Badge label={getLearningStatusLabel(module.status)} variant={badgeVariant} />
          </View>
          <AppText variant="sectionTitle">{module.title}</AppText>
          <AppText variant="caption" color="accent">{module.tagline}</AppText>
          <AppText color="secondary">{module.description}</AppText>
        </View>
      </View>
      {module.status === "in_progress" ? <HanziPattern compact /> : <BrushStroke color={isLocked ? theme.colors.textMuted : theme.colors.seal} width={150} />}
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.sm }}>
        {module.focusAreas.map((area) => (
          <Badge key={area} label={area} />
        ))}
      </View>
      <ProgressBar value={module.progress} label={`${module.lessonCount} licoes - ${formatEstimatedMinutes(module.estimatedMinutes)}`} showPercent />
    </AppCard>
  );
}


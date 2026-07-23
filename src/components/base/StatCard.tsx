import type { ReactNode } from "react";
import { View } from "react-native";

import { AppCard } from "@/components/base/AppCard";
import { AppText } from "@/components/base/AppText";
import { useTheme } from "@/theme/theme";

type StatCardTone = "default" | "warm" | "cool" | "success" | "accent" | "hero" | "lesson" | "quiz" | "review" | "achievement";

type StatCardProps = {
  label: string;
  value: string;
  detail?: string;
  icon?: ReactNode;
  tone?: StatCardTone;
};

export function StatCard({ label, value, detail, icon, tone = "default" }: StatCardProps) {
  const theme = useTheme();

  return (
    <AppCard tone={tone}>
      <View style={{ alignItems: "center", flexDirection: "row", gap: theme.spacing.md }}>
        {icon ? <View>{icon}</View> : null}
        <View style={{ flex: 1, gap: theme.spacing.xs }}>
          <AppText variant="caption" color="muted">{label}</AppText>
          <AppText variant="metric">{value}</AppText>
          {detail ? <AppText color="secondary">{detail}</AppText> : null}
        </View>
      </View>
    </AppCard>
  );
}

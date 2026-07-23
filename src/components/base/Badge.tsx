import { View } from "react-native";

import { AppText } from "@/components/base/AppText";
import { useTheme } from "@/theme/theme";

type BadgeVariant = "default" | "success" | "warning" | "locked" | "info" | "accent";
type BadgeTextColor = "secondary" | "success" | "accent" | "muted" | "info";

type BadgeProps = {
  label: string;
  variant?: BadgeVariant;
};

export function Badge({ label, variant = "default" }: BadgeProps) {
  const theme = useTheme();
  const backgroundColor = {
    default: theme.colors.surfaceElevated,
    success: theme.colors.primarySoft,
    warning: theme.colors.hanziHighlight,
    locked: theme.colors.surfaceElevated,
    info: theme.colors.infoSoft,
    accent: theme.colors.accentSoft
  }[variant];
  const textColorMap: Record<BadgeVariant, BadgeTextColor> = {
    default: "secondary",
    success: "success",
    warning: "accent",
    locked: "muted",
    info: "info",
    accent: "accent"
  };
  const textColor = textColorMap[variant];

  return (
    <View
      style={{
        alignSelf: "flex-start",
        backgroundColor,
        borderRadius: theme.radii.full,
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.xs
      }}
    >
      <AppText variant="caption" color={textColor}>
        {label}
      </AppText>
    </View>
  );
}

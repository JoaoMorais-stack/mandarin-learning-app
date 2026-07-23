import type { PropsWithChildren } from "react";
import { Text, type TextProps, type TextStyle } from "react-native";

import { useTheme } from "@/theme/theme";

type AppTextVariant =
  | "hero"
  | "title"
  | "sectionTitle"
  | "subtitle"
  | "body"
  | "caption"
  | "label"
  | "metric"
  | "button"
  | "hanziLarge"
  | "pinyin";

type AppTextColor = "primary" | "secondary" | "muted" | "danger" | "success" | "accent" | "info";

type AppTextProps = PropsWithChildren<
  TextProps & {
    variant?: AppTextVariant;
    color?: AppTextColor;
    align?: TextStyle["textAlign"];
  }
>;

export function AppText({
  children,
  variant = "body",
  color = "primary",
  align,
  style,
  ...props
}: AppTextProps) {
  const theme = useTheme();

  const colorMap = {
    primary: theme.colors.textPrimary,
    secondary: theme.colors.textSecondary,
    muted: theme.colors.textMuted,
    danger: theme.colors.danger,
    success: theme.colors.success,
    accent: theme.colors.accent,
    info: theme.colors.info
  };

  return (
    <Text
      style={[
        theme.typography[variant],
        {
          color: colorMap[color],
          textAlign: align
        },
        style
      ]}
      {...props}
    >
      {children}
    </Text>
  );
}

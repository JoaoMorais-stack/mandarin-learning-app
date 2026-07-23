import type { PropsWithChildren } from "react";
import { Platform, Pressable, StyleSheet, View, type ViewStyle } from "react-native";

import { useTheme } from "@/theme/theme";

type AppCardTone =
  | "default"
  | "warm"
  | "cool"
  | "success"
  | "accent"
  | "hero"
  | "lesson"
  | "quiz"
  | "review"
  | "achievement";

type AppCardProps = PropsWithChildren<{
  onPress?: () => void;
  elevated?: boolean;
  tone?: AppCardTone;
}>;

type WebShadowStyle = ViewStyle & {
  boxShadow?: string;
};

export function AppCard({ children, onPress, elevated = false, tone = "default" }: AppCardProps) {
  const theme = useTheme();
  const toneStyle = {
    default: {
      backgroundColor: elevated ? theme.colors.surfaceElevated : theme.colors.surface,
      borderColor: theme.colors.border
    },
    warm: {
      backgroundColor: theme.colors.surfaceWarm,
      borderColor: theme.colors.warningSoft
    },
    cool: {
      backgroundColor: theme.colors.surfaceCool,
      borderColor: theme.colors.infoSoft
    },
    success: {
      backgroundColor: theme.colors.successSoft,
      borderColor: theme.colors.primarySoft
    },
    accent: {
      backgroundColor: theme.colors.accentSoft,
      borderColor: theme.colors.accentSoft
    },
    hero: {
      backgroundColor: theme.colors.surfaceHero,
      borderColor: theme.colors.primarySoft
    },
    lesson: {
      backgroundColor: theme.colors.surfaceLesson,
      borderColor: theme.colors.goldSoft
    },
    quiz: {
      backgroundColor: theme.colors.surfaceQuiz,
      borderColor: theme.colors.audioSoft
    },
    review: {
      backgroundColor: theme.colors.surfaceReview,
      borderColor: theme.colors.infoSoft
    },
    achievement: {
      backgroundColor: theme.colors.surfaceAchievement,
      borderColor: theme.colors.goldSoft
    }
  }[tone];

  const shadowStyle: WebShadowStyle =
    Platform.OS === "web"
      ? { boxShadow: "0px 14px 32px rgba(20, 38, 33, 0.10)" }
      : {
          elevation: 2,
          shadowColor: "#000000",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.08,
          shadowRadius: 12
        };

  const cardStyle = [
    styles.card,
    shadowStyle,
    {
      backgroundColor: toneStyle.backgroundColor,
      borderColor: toneStyle.borderColor,
      borderRadius: theme.radii.lg,
      padding: theme.spacing.lg
    }
  ];

  if (onPress) {
    return (
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={({ pressed }) => [...cardStyle, { opacity: pressed ? 0.88 : 1, transform: [{ scale: pressed ? 0.99 : 1 }] }]}
      >
        {children}
      </Pressable>
    );
  }

  return <View style={cardStyle}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    gap: 12,
    overflow: "hidden"
  }
});

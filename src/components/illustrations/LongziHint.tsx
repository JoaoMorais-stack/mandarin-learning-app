import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";

import { AppText } from "@/components/base/AppText";
import { useTheme } from "@/theme/theme";

import { LongziMascotImage, type LongziMascotVariant } from "./LongziMascotImage";

type LongziHintProps = {
  children: string;
  size?: number;
  style?: StyleProp<ViewStyle>;
  title?: string;
  variant?: LongziMascotVariant;
};

export function LongziHint({ children, size = 76, style, title = "Dica do Longzi", variant = "lessonTip" }: LongziHintProps) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.wrapper,
        {
          backgroundColor: theme.colors.surfaceElevated,
          borderColor: theme.colors.border,
          gap: theme.spacing.md,
          padding: theme.spacing.md
        },
        style
      ]}
    >
      <LongziMascotImage size={size} variant={variant} />
      <View style={{ flex: 1, gap: theme.spacing.xs }}>
        <AppText variant="label">{title}</AppText>
        <AppText color="secondary">{children}</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: "center",
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: "row"
  }
});

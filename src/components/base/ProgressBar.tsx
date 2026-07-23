import { StyleSheet, View } from "react-native";

import { AppText } from "@/components/base/AppText";
import { useTheme } from "@/theme/theme";
import { clampProgress, formatPercent } from "@/utils/learning";

type ProgressBarProps = {
  value: number;
  label?: string;
  showPercent?: boolean;
};

export function ProgressBar({ value, label, showPercent = false }: ProgressBarProps) {
  const theme = useTheme();
  const normalizedValue = clampProgress(value);

  return (
    <View style={styles.wrapper}>
      {label || showPercent ? (
        <View style={styles.labelRow}>
          {label ? <AppText variant="caption">{label}</AppText> : <View />}
          {showPercent ? (
            <AppText variant="caption" color="muted">
              {formatPercent(normalizedValue)}
            </AppText>
          ) : null}
        </View>
      ) : null}
      <View style={[styles.track, { backgroundColor: theme.colors.surfaceElevated }]}>
        <View
          style={[
            styles.fill,
            {
              backgroundColor: theme.colors.progress,
              width: `${normalizedValue * 100}%`
            }
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 6
  },
  labelRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  track: {
    borderRadius: 999,
    height: 8,
    overflow: "hidden"
  },
  fill: {
    borderRadius: 999,
    height: "100%"
  }
});

import { StyleSheet, View } from "react-native";

import { AppText } from "@/components/base/AppText";
import { useTheme } from "@/theme/theme";

type HanziPatternProps = {
  compact?: boolean;
};

const hanzi = ["人", "口", "日", "水", "火", "妈", "马", "好"];

export function HanziPattern({ compact = false }: HanziPatternProps) {
  const theme = useTheme();

  return (
    <View style={[styles.wrap, { gap: theme.spacing.sm }]}>
      {hanzi.slice(0, compact ? 5 : hanzi.length).map((item, index) => (
        <View
          key={`${item}-${index}`}
          style={[
            styles.tile,
            {
              backgroundColor: index % 3 === 0 ? theme.colors.hanziHighlight : index % 3 === 1 ? theme.colors.primarySoft : theme.colors.accentSoft,
              borderColor: theme.colors.border
            }
          ]}
        >
          <AppText variant="subtitle">{item}</AppText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    alignItems: "center",
    borderRadius: 14,
    borderWidth: 1,
    height: 42,
    justifyContent: "center",
    width: 42
  },
  wrap: {
    flexDirection: "row",
    flexWrap: "wrap"
  }
});


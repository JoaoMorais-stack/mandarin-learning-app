import { ActivityIndicator, View } from "react-native";

import { AppText } from "@/components/base/AppText";
import { useTheme } from "@/theme/theme";

type LoadingStateProps = {
  label?: string;
};

export function LoadingState({ label = "Carregando..." }: LoadingStateProps) {
  const theme = useTheme();

  return (
    <View style={{ alignItems: "center", gap: theme.spacing.md, padding: theme.spacing["2xl"] }}>
      <ActivityIndicator color={theme.colors.primary} />
      <AppText color="secondary">{label}</AppText>
    </View>
  );
}

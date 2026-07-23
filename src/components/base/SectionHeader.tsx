import { View } from "react-native";

import { AppText } from "@/components/base/AppText";
import { useTheme } from "@/theme/theme";

type SectionHeaderProps = {
  title: string;
  description?: string;
  action?: string;
};

export function SectionHeader({ title, description, action }: SectionHeaderProps) {
  const theme = useTheme();

  return (
    <View style={{ gap: theme.spacing.xs }}>
      <View style={{ alignItems: "center", flexDirection: "row", justifyContent: "space-between" }}>
        <AppText variant="sectionTitle">{title}</AppText>
        {action ? (
          <AppText variant="caption" color="accent">
            {action}
          </AppText>
        ) : null}
      </View>
      {description ? (
        <AppText color="secondary">
          {description}
        </AppText>
      ) : null}
    </View>
  );
}

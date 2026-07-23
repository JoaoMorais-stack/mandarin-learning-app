import { View } from "react-native";

import { AppCard } from "@/components/base/AppCard";
import { AppText } from "@/components/base/AppText";
import { Badge } from "@/components/base/Badge";
import { AudioButton } from "@/components/learning/AudioButton";
import { useTheme } from "@/theme/theme";
import type { Character } from "@/types";

type HanziCardProps = {
  character: Character;
};

export function HanziCard({ character }: HanziCardProps) {
  const theme = useTheme();
  const normalizedPinyin = character.pinyin.replace(/\s+/g, "-").toLowerCase();

  return (
    <AppCard tone="warm">
      <View style={{ alignItems: "center", gap: 4 }}>
        <AppText variant="hanziLarge">{character.hanzi}</AppText>
        <AppText variant="pinyin" color="secondary">
          {character.pinyin}
        </AppText>
        <AppText variant="subtitle">{character.meaningPt}</AppText>
      </View>
      <View style={{ flexDirection: "row", justifyContent: "center", gap: theme.spacing.sm }}>
        {character.radical ? <Badge label={`radical ${character.radical}`} variant="warning" /> : null}
        {character.strokeCount ? <Badge label={`${character.strokeCount} tracos`} variant="info" /> : null}
      </View>
      <AudioButton audioId={`pinyin-${normalizedPinyin}`} label="Ouvir pronuncia" />
    </AppCard>
  );
}

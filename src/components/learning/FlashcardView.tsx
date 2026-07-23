import { useState } from "react";
import { View } from "react-native";

import { AppButton } from "@/components/base/AppButton";
import { AppCard } from "@/components/base/AppCard";
import { AppText } from "@/components/base/AppText";
import { useTheme } from "@/theme/theme";
import type { Flashcard } from "@/types";

type FlashcardViewProps = {
  flashcard: Flashcard;
};

export function FlashcardView({ flashcard }: FlashcardViewProps) {
  const [revealed, setRevealed] = useState(false);
  const theme = useTheme();

  return (
    <AppCard tone="cool">
      <View style={{ alignItems: "center", gap: theme.spacing.sm, paddingVertical: theme.spacing.lg }}>
        <AppText variant="caption" color="muted">
          {flashcard.type === "character" ? "Hanzi" : "Cartao"}
        </AppText>
        <AppText variant={flashcard.type === "character" ? "hanziLarge" : "sectionTitle"} align="center">
          {flashcard.front}
        </AppText>
        {flashcard.pinyin ? (
          <AppText variant="pinyin" color="secondary">
            {flashcard.pinyin}
          </AppText>
        ) : null}
        {revealed ? (
          <View style={{ alignItems: "center", gap: theme.spacing.xs }}>
            <AppText variant="caption" color="muted">
              Resposta
            </AppText>
            <AppText variant="subtitle" align="center">
              {flashcard.back}
            </AppText>
          </View>
        ) : (
          <AppButton label="Mostrar resposta" onPress={() => setRevealed(true)} />
        )}
      </View>
      {revealed ? (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.sm, justifyContent: "center" }}>
          <AppButton label="Errei" variant="ghost" />
          <AppButton label="Dificil" variant="ghost" />
          <AppButton label="Medio" variant="secondary" />
          <AppButton label="Facil" variant="secondary" />
        </View>
      ) : null}
    </AppCard>
  );
}

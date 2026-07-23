import { useRouter } from "expo-router";
import { RotateCcw, Star } from "lucide-react-native";
import { View } from "react-native";

import { AppButton } from "@/components/base/AppButton";
import { AppCard } from "@/components/base/AppCard";
import { AppText } from "@/components/base/AppText";
import { Badge } from "@/components/base/Badge";
import { StatCard } from "@/components/base/StatCard";
import { HanziPattern, LongziMascotImage, ToneWaves } from "@/components/illustrations";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { localFlashcards } from "@/data/localContent";
import { useFlashcards } from "@/features/content";
import { getReviewLongziVariant } from "@/features/mascot";
import { useLocalProgressStore } from "@/store/localProgress";
import { useTheme } from "@/theme/theme";

export default function ReviewScreen() {
  const router = useRouter();
  const theme = useTheme();
  const completedReviewSessions = useLocalProgressStore((state) => state.completedReviewSessions);
  const getDueFlashcardIds = useLocalProgressStore((state) => state.getDueFlashcardIds);
  const lastFlashcardRating = useLocalProgressStore((state) => state.lastFlashcardRating);
  const flashcardsQuery = useFlashcards();
  const flashcards = flashcardsQuery.data?.data ?? localFlashcards;
  const dueFlashcardIds = getDueFlashcardIds(flashcards.map((card) => card.id));
  const visibleFlashcards = dueFlashcardIds.length > 0 ? flashcards.filter((card) => dueFlashcardIds.includes(card.id)) : flashcards;

  return (
    <ScreenContainer>
      <AppCard tone="review">
        <View style={{ alignItems: "center", flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.lg }}>
          <View style={{ flex: 1, gap: theme.spacing.sm, minWidth: 220 }}>
            <Badge label="treino rapido" variant="info" />
            <AppText variant="hero">Revisao diaria</AppText>
            <AppText color="secondary">Uma sessao curta para manter hanzi, pinyin e significado vivos.</AppText>
          </View>
          <LongziMascotImage size={112} variant={getReviewLongziVariant("start")} />
        </View>
        <ToneWaves width={230} />
      </AppCard>

      <StatCard
        label="Cards para hoje"
        value={`${visibleFlashcards.length}`}
        detail={`${completedReviewSessions} sessoes concluidas${lastFlashcardRating ? ` - ultima: ${lastFlashcardRating}` : ""}.`}
        tone="cool"
        icon={<RotateCcw size={24} color={theme.colors.info} />}
      />

      <AppCard tone="lesson">
        <AppText variant="sectionTitle">Fila de hoje</AppText>
        <HanziPattern />
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.sm }}>
          {visibleFlashcards.map((card) => (
            <Badge key={card.id} label={card.front} variant={card.type === "character" ? "accent" : "info"} />
          ))}
        </View>
        <AppText color="secondary">{dueFlashcardIds.length > 0 ? "Mostre a resposta, avalie e o SRS local calcula a proxima data." : "Sem vencidos agora; voce ainda pode fazer um treino livre."}</AppText>
        <AppButton label="Comecar revisao" onPress={() => router.push("/flashcards")} />
      </AppCard>

      <AppButton label="Revisar favoritos" onPress={() => router.push("/favorites")} variant="secondary" icon={<Star size={18} color={theme.colors.favorite} />} />
    </ScreenContainer>
  );
}

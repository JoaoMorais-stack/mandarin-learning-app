import { useRouter } from "expo-router";
import { CheckCircle2, Frown, Meh, Smile, Zap } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { AppButton } from "@/components/base/AppButton";
import { AppCard } from "@/components/base/AppCard";
import { AppText } from "@/components/base/AppText";
import { Badge } from "@/components/base/Badge";
import { ProgressBar } from "@/components/base/ProgressBar";
import { EmptyState } from "@/components/feedback/EmptyState";
import { LongziHint, LongziMascotImage } from "@/components/illustrations";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { localFlashcards } from "@/data/localContent";
import { useFlashcards } from "@/features/content";
import { getReviewLongziVariant } from "@/features/mascot";
import { useLocalProgressStore, type FavoriteKind } from "@/store/localProgress";
import { useTheme } from "@/theme/theme";
import type { DifficultyRating } from "@/types";

const ratings: { icon: typeof Frown; label: string; value: DifficultyRating; variant: "ghost" | "secondary" }[] = [
  { icon: Frown, label: "Errei", value: "again", variant: "ghost" },
  { icon: Zap, label: "Dificil", value: "hard", variant: "ghost" },
  { icon: Meh, label: "Medio", value: "medium", variant: "secondary" },
  { icon: Smile, label: "Facil", value: "easy", variant: "secondary" }
];

export default function FlashcardsScreen() {
  const router = useRouter();
  const theme = useTheme();
  const completeReviewSession = useLocalProgressStore((state) => state.completeReviewSession);
  const getDueFlashcardIds = useLocalProgressStore((state) => state.getDueFlashcardIds);
  const reviewFlashcard = useLocalProgressStore((state) => state.reviewFlashcard);
  const toggleFavorite = useLocalProgressStore((state) => state.toggleFavorite);
  const isFavorite = useLocalProgressStore((state) => state.isFavorite);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);
  const [lastRating, setLastRating] = useState<DifficultyRating | null>(null);
  const flashcardsQuery = useFlashcards();
  const flashcards = flashcardsQuery.data?.data ?? localFlashcards;
  const dueFlashcardIds = getDueFlashcardIds(flashcards.map((item) => item.id));
  const studyQueue = dueFlashcardIds.length > 0 ? flashcards.filter((item) => dueFlashcardIds.includes(item.id)) : flashcards;
  const flashcard = studyQueue[index] ?? studyQueue[0];

  if (!flashcard) {
    return (
      <ScreenContainer>
        <EmptyState title="Nenhum flashcard" description="O conteudo local ainda nao trouxe cards para revisar." />
      </ScreenContainer>
    );
  }

  const progress = finished ? 1 : (index + 1) / studyQueue.length;
  const favoriteKind = (flashcard.targetType === "phrase" ? "phrase" : flashcard.targetType === "character" ? "character" : "flashcard") as FavoriteKind;
  const favoriteId = flashcard.targetId ?? flashcard.id;

  function rateCard(rating: DifficultyRating) {
    setLastRating(rating);
    reviewFlashcard(flashcard.id, rating);

    if (index < studyQueue.length - 1) {
      setIndex((current) => current + 1);
      setRevealed(false);
      return;
    }

    completeReviewSession(rating);
    setFinished(true);
  }

  if (finished) {
    return (
      <ScreenContainer>
        <AppCard tone="achievement">
          <View style={{ alignItems: "center", gap: theme.spacing.md }}>
            <LongziMascotImage size={142} variant={getReviewLongziVariant("done")} />
            <Badge label="sessao concluida" variant="success" />
            <AppText variant="hero" align="center">Revisao finalizada</AppText>
            <AppText color="secondary" align="center">{studyQueue.length} cards revisados. Ultima avaliacao: {lastRating ?? "sem registro"}.</AppText>
          </View>
        </AppCard>
        <AppButton label="Voltar para revisao" onPress={() => router.replace("/(tabs)/review")} />
        <AppButton label="Rever cards" onPress={() => { setIndex(0); setRevealed(false); setFinished(false); }} variant="secondary" />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <Badge label="flashcards locais" variant="warning" />
      <AppText variant="hero">Flashcards</AppText>
      <ProgressBar value={progress} label={`Cartao ${index + 1}/${studyQueue.length}`} showPercent />
      <AppText color="secondary">{dueFlashcardIds.length > 0 ? `${dueFlashcardIds.length} cards vencidos para hoje.` : "Sem vencidos agora; mostrando treino livre."}</AppText>

      <AppCard tone="review">
        <View style={{ alignItems: "center", gap: theme.spacing.md, paddingVertical: theme.spacing.lg }}>
          <LongziMascotImage size={92} variant={getReviewLongziVariant("flashcard")} />
          <AppText variant="caption" color="muted">{flashcard.type === "character" ? "Hanzi" : "Cartao"}</AppText>
          <AppText variant={flashcard.type === "character" ? "hanziLarge" : "sectionTitle"} align="center">{flashcard.front}</AppText>
          {flashcard.pinyin ? <AppText variant="pinyin" color="accent">{flashcard.pinyin}</AppText> : null}
          {revealed ? (
            <AppCard tone="lesson">
              <CheckCircle2 size={22} color={theme.colors.success} />
              <AppText variant="caption" color="muted">Resposta</AppText>
              <AppText variant="subtitle" align="center">{flashcard.back}</AppText>
            </AppCard>
          ) : (
            <AppButton label="Mostrar resposta" onPress={() => setRevealed(true)} />
          )}
        </View>
        <AppButton label={isFavorite(favoriteKind, favoriteId) ? "Remover favorito" : "Favoritar"} onPress={() => toggleFavorite(favoriteKind, favoriteId)} variant="secondary" />
      </AppCard>
      <LongziHint size={68} variant="flashcard">Leia a frente, fale o pinyin em voz baixa e so depois revele a resposta.</LongziHint>

      {revealed ? (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.sm, justifyContent: "center" }}>
          {ratings.map((rating) => {
            const Icon = rating.icon;
            return (
              <AppButton key={rating.value} label={rating.label} onPress={() => rateCard(rating.value)} variant={rating.variant} icon={<Icon size={17} color={rating.variant === "secondary" ? theme.colors.primary : theme.colors.textPrimary} />} />
            );
          })}
        </View>
      ) : null}

      <AppButton label="Voltar para revisao" onPress={() => router.push("/(tabs)/review")} variant="ghost" />
    </ScreenContainer>
  );
}

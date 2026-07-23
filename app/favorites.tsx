import { Star } from "lucide-react-native";
import { View } from "react-native";

import { AppButton } from "@/components/base/AppButton";
import { AppCard } from "@/components/base/AppCard";
import { AppText } from "@/components/base/AppText";
import { Badge } from "@/components/base/Badge";
import { EmptyState } from "@/components/feedback/EmptyState";
import { HanziPattern, LongziHint, LongziMascotImage } from "@/components/illustrations";
import { HanziCard } from "@/components/learning/HanziCard";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { localCharacters, localPhrases, localVocabulary } from "@/data/localContent";
import { useLocalProgressStore } from "@/store/localProgress";
import { useTheme } from "@/theme/theme";

export default function FavoritesScreen() {
  const theme = useTheme();
  const favoriteItems = useLocalProgressStore((state) => state.favoriteItems);
  const toggleFavorite = useLocalProgressStore((state) => state.toggleFavorite);
  const favoriteCharacters = localCharacters.filter((item) => favoriteItems.some((favorite) => favorite.kind === "character" && favorite.id === item.id));
  const favoriteVocabulary = localVocabulary.filter((item) => favoriteItems.some((favorite) => favorite.kind === "vocabulary" && favorite.id === item.id));
  const favoritePhrases = localPhrases.filter((item) => favoriteItems.some((favorite) => favorite.kind === "phrase" && favorite.id === item.id));
  const hasFavorites = favoriteItems.length > 0;

  return (
    <ScreenContainer>
      <AppCard tone="hero">
        <View style={{ alignItems: "center", flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.lg }}>
          <View style={{ flex: 1, gap: theme.spacing.sm, minWidth: 220 }}>
            <Badge label="favoritos locais" variant="accent" />
            <AppText variant="hero">Favoritos</AppText>
            <AppText color="secondary">Itens marcados ficam salvos localmente para revisao rapida.</AppText>
          </View>
          <LongziMascotImage size={108} variant="encouraging" />
        </View>
        <HanziPattern />
      </AppCard>

      {!hasFavorites ? (
        <View style={{ gap: theme.spacing.md }}>
          <EmptyState title="Nenhum favorito ainda" description="Abra uma licao ou use os atalhos abaixo para salvar seus primeiros itens." />
          <LongziHint size={72} variant="greeting">Quando algo parecer importante, marque como favorito para revisar sem procurar de novo.</LongziHint>
        </View>
      ) : null}

      {favoriteCharacters.map((character) => (
        <View key={character.id} style={{ gap: theme.spacing.sm }}>
          <HanziCard character={character} />
          <AppButton label="Remover favorito" onPress={() => toggleFavorite("character", character.id)} variant="secondary" />
        </View>
      ))}

      {favoriteVocabulary.map((item) => (
        <AppCard key={item.id} tone="lesson">
          <AppText variant="sectionTitle">{item.hanzi} - {item.pinyin}</AppText>
          <AppText color="secondary">{item.meaningPt}. {item.examplePt}</AppText>
          <AppButton label="Remover favorito" onPress={() => toggleFavorite("vocabulary", item.id)} variant="secondary" />
        </AppCard>
      ))}

      {favoritePhrases.map((phrase) => (
        <AppCard key={phrase.id} tone="review">
          <AppText variant="sectionTitle">{phrase.hanzi} - {phrase.pinyin}</AppText>
          <AppText color="secondary">{phrase.translationPt}</AppText>
          <AppButton label="Remover favorito" onPress={() => toggleFavorite("phrase", phrase.id)} variant="secondary" />
        </AppCard>
      ))}

      <AppCard tone="warm">
        <Star size={24} color={theme.colors.favorite} />
        <AppText variant="sectionTitle">Atalhos para testar</AppText>
        <AppText color="secondary">Adicione itens locais sem precisar voltar para uma licao.</AppText>
        <AppButton label="Favoritar 人" onPress={() => toggleFavorite("character", "ren")} variant="secondary" />
        <AppButton label="Favoritar 你好" onPress={() => toggleFavorite("phrase", "ni-hao")} variant="secondary" />
      </AppCard>
    </ScreenContainer>
  );
}

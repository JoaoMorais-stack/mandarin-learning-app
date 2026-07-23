import { BookOpen, Flame, GraduationCap, MessageCircle } from "lucide-react-native";
import { View } from "react-native";

import { AppCard } from "@/components/base/AppCard";
import { AppText } from "@/components/base/AppText";
import { Badge } from "@/components/base/Badge";
import { ProgressBar } from "@/components/base/ProgressBar";
import { SectionHeader } from "@/components/base/SectionHeader";
import { StatCard } from "@/components/base/StatCard";
import { BrushStroke, LongziMascotImage } from "@/components/illustrations";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { getLessonsByModule, localCharacters, localPhrases, localVocabulary, moduleZeroId } from "@/data/localContent";
import { useCharacters, usePhrases, useVocabulary } from "@/features/content";
import { useLocalProgressStore } from "@/store/localProgress";
import { useTheme } from "@/theme/theme";
import { formatXp } from "@/utils/learning";

export default function DashboardScreen() {
  const theme = useTheme();
  const completedLessonIds = useLocalProgressStore((state) => state.completedLessonIds);
  const completedQuizIds = useLocalProgressStore((state) => state.completedQuizIds);
  const dailyGoalMinutes = useLocalProgressStore((state) => state.dailyGoalMinutes);
  const getModuleProgress = useLocalProgressStore((state) => state.getModuleProgress);
  const level = useLocalProgressStore((state) => state.level);
  const streakDays = useLocalProgressStore((state) => state.streakDays);
  const studiedMinutesToday = useLocalProgressStore((state) => state.studiedMinutesToday);
  const syncStatus = useLocalProgressStore((state) => state.syncStatus);
  const totalStudyMinutes = useLocalProgressStore((state) => state.totalStudyMinutes);
  const xp = useLocalProgressStore((state) => state.xp);
  const charactersQuery = useCharacters();
  const phrasesQuery = usePhrases();
  const vocabularyQuery = useVocabulary();

  const moduleZeroProgress = getModuleProgress(moduleZeroId);
  const completedLessons = getLessonsByModule(moduleZeroId).filter((lesson) => completedLessonIds.includes(lesson.id));
  const learnedCharacterIds = new Set(completedLessons.flatMap((lesson) => lesson.characterIds));
  const learnedVocabularyIds = new Set(completedLessons.flatMap((lesson) => lesson.vocabularyIds));
  const learnedPhraseIds = new Set(completedLessons.flatMap((lesson) => lesson.phraseIds));
  const characters = charactersQuery.data?.data ?? localCharacters;
  const vocabulary = vocabularyQuery.data?.data ?? localVocabulary;
  const phrases = phrasesQuery.data?.data ?? localPhrases;

  return (
    <ScreenContainer>
      <AppCard tone="achievement">
        <View style={{ alignItems: "center", flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.lg }}>
          <View style={{ flex: 1, gap: theme.spacing.sm, minWidth: 220 }}>
            <Badge label={`progresso ${syncStatus}`} variant={syncStatus === "synced" ? "success" : "info"} />
            <AppText variant="hero">Progresso</AppText>
            <BrushStroke width={160} />
            <AppText color="secondary">{formatXp(xp)} acumulados. Nivel {level}.</AppText>
          </View>
          <LongziMascotImage size={118} variant={xp > 0 ? "dashboardProud" : "dashboardEmpty"} />
        </View>
        <ProgressBar value={(xp % 120) / 120} label="Proximo nivel" showPercent />
      </AppCard>

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.md }}>
        <View style={{ flex: 1, minWidth: 160 }}>
          <StatCard label="Streak" value={`${streakDays} dias`} detail="Atualizado ao estudar." tone="warm" icon={<Flame size={24} color={theme.colors.warning} />} />
        </View>
        <View style={{ flex: 1, minWidth: 160 }}>
          <StatCard label="Meta diaria" value={`${studiedMinutesToday}/${dailyGoalMinutes} min`} detail={`${totalStudyMinutes} min totais.`} tone="cool" icon={<BookOpen size={24} color={theme.colors.info} />} />
        </View>
      </View>

      <SectionHeader title="Modulo atual" description="Mapa do Mandarim" />
      <AppCard tone="lesson">
        <ProgressBar value={moduleZeroProgress} label="Modulo 0" showPercent />
        <AppText color="secondary">{completedLessonIds.length} licoes e {completedQuizIds.length} quizzes concluidos.</AppText>
      </AppCard>

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.md }}>
        <View style={{ flex: 1, minWidth: 150 }}>
          <StatCard label="Hanzi" value={`${learnedCharacterIds.size}/${characters.length}`} detail="Reconhecidos localmente." icon={<GraduationCap size={24} color={theme.colors.primary} />} />
        </View>
        <View style={{ flex: 1, minWidth: 150 }}>
          <StatCard label="Palavras" value={`${learnedVocabularyIds.size}/${vocabulary.length}`} detail="Ligadas as licoes." tone="cool" icon={<BookOpen size={24} color={theme.colors.info} />} />
        </View>
        <View style={{ flex: 1, minWidth: 150 }}>
          <StatCard label="Frases" value={`${learnedPhraseIds.size}/${phrases.length}`} detail="Modelos curtos." tone="warm" icon={<MessageCircle size={24} color={theme.colors.warning} />} />
        </View>
      </View>
    </ScreenContainer>
  );
}

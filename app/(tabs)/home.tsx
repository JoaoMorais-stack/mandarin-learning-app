import { useRouter } from "expo-router";
import { BookOpenCheck, Flame, Map, RotateCcw, Sparkles, Trophy } from "lucide-react-native";
import { View } from "react-native";

import { AppButton } from "@/components/base/AppButton";
import { AppCard } from "@/components/base/AppCard";
import { AppText } from "@/components/base/AppText";
import { Badge } from "@/components/base/Badge";
import { ProgressBar } from "@/components/base/ProgressBar";
import { SectionHeader } from "@/components/base/SectionHeader";
import { StatCard } from "@/components/base/StatCard";
import { BrushStroke, HanziPattern, LongziHint, LongziMascotImage, ToneWaves } from "@/components/illustrations";
import { LessonCard } from "@/components/learning/LessonCard";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { getModuleById, localDailyReviewCount, localLessons, mockUserProfile, moduleZeroId } from "@/data/localContent";
import { useAuth } from "@/features/auth";
import { useFlashcards, useModules } from "@/features/content";
import { getHomeLongziVariants } from "@/features/mascot";
import { useLocalProgressStore } from "@/store/localProgress";
import { useTheme } from "@/theme/theme";
import { formatPercent, formatXp, getGreeting } from "@/utils/learning";

export default function HomeScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { user } = useAuth();
  const completedLessonIds = useLocalProgressStore((state) => state.completedLessonIds);
  const dailyGoalMinutes = useLocalProgressStore((state) => state.dailyGoalMinutes);
  const getModuleProgress = useLocalProgressStore((state) => state.getModuleProgress);
  const getNextLesson = useLocalProgressStore((state) => state.getNextLesson);
  const level = useLocalProgressStore((state) => state.level);
  const streakDays = useLocalProgressStore((state) => state.streakDays);
  const studiedMinutesToday = useLocalProgressStore((state) => state.studiedMinutesToday);
  const xp = useLocalProgressStore((state) => state.xp);
  const flashcardsQuery = useFlashcards();
  const modulesQuery = useModules();

  const nextLesson = getNextLesson() ?? localLessons[0];
  const module = getModuleById(nextLesson.moduleId);
  const moduleProgress = getModuleProgress(module?.id ?? moduleZeroId);
  const dailyProgress = studiedMinutesToday / dailyGoalMinutes;
  const displayName = user?.displayName ?? user?.email?.split("@")[0] ?? mockUserProfile.displayName;
  const contentSource = modulesQuery.data?.source ?? "local";
  const dailyReviewCount = flashcardsQuery.data?.data.length ?? localDailyReviewCount;
  const longzi = getHomeLongziVariants({
    completedLessonsCount: completedLessonIds.length,
    moduleProgress,
    reviewCount: dailyReviewCount
  });

  return (
    <ScreenContainer>
      <AppCard tone="hero">
        <View style={{ alignItems: "center", flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.lg }}>
          <View style={{ flex: 1, gap: theme.spacing.sm, minWidth: 220 }}>
            <Badge label={contentSource === "supabase" ? "conteudo Supabase" : "conteudo local"} variant={contentSource === "supabase" ? "success" : "info"} />
            <AppText variant="caption" color="accent">{getGreeting()}, {displayName}</AppText>
            <AppText variant="hero">{completedLessonIds.length > 0 ? "Seu plano de hoje" : "Comece pelo mapa"}</AppText>
            <BrushStroke width={170} />
            <AppText color="secondary">Longzi separou uma sessao curta: licao, quiz e revisao em poucos minutos.</AppText>
          </View>
          <LongziMascotImage size={118} variant={longzi.hero} />
        </View>
        <ProgressBar value={dailyProgress} label={`Meta diaria: ${studiedMinutesToday}/${dailyGoalMinutes} min`} showPercent />
        <LongziHint size={70} variant={longzi.contextual}>Um passo pequeno hoje ja conta: abra a proxima licao, responda o quiz e deixe o streak respirar.</LongziHint>
        <AppButton label="Continuar estudo" onPress={() => router.push(`/lessons/${nextLesson.id}`)} icon={<Sparkles size={18} color="#FFFFFF" />} />
      </AppCard>

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.md }}>
        <View style={{ flex: 1, minWidth: 160 }}>
          <StatCard label="XP" value={formatXp(xp)} detail={`Nivel ${level}`} tone="achievement" icon={<Trophy size={24} color={theme.colors.gold} />} />
        </View>
        <View style={{ flex: 1, minWidth: 160 }}>
          <StatCard label="Sequencia" value={`${streakDays} dias`} detail="Volte amanha para manter." tone="warm" icon={<Flame size={24} color={theme.colors.warning} />} />
        </View>
      </View>

      <SectionHeader title="Proxima licao" description="Um passo claro para agora." />
      <LessonCard
        lesson={{ ...nextLesson, progress: completedLessonIds.includes(nextLesson.id) ? 1 : 0, status: completedLessonIds.includes(nextLesson.id) ? "completed" : "available" }}
        onPress={() => router.push(`/lessons/${nextLesson.id}`)}
      />

      <AppCard tone="lesson">
        <View style={{ flexDirection: "row", gap: theme.spacing.md }}>
          <BookOpenCheck size={24} color={theme.colors.primary} />
          <View style={{ flex: 1, gap: theme.spacing.sm }}>
            <AppText variant="sectionTitle">Mapa do Mandarim</AppText>
            <AppText color="secondary">{formatPercent(moduleProgress)} concluido. A trilha comeca pela logica antes da memorizacao.</AppText>
          </View>
        </View>
        <HanziPattern compact />
        <ProgressBar value={moduleProgress} showPercent />
        <LongziHint size={68} variant="homeNextLesson">A proxima licao fica melhor quando voce entra sabendo qual pergunta ela responde.</LongziHint>
        <AppButton label="Ver trilha" onPress={() => router.push("/(tabs)/learning-path")} variant="secondary" icon={<Map size={18} color={theme.colors.primary} />} />
      </AppCard>

      <AppCard tone="review">
        <View style={{ flexDirection: "row", gap: theme.spacing.md }}>
          <RotateCcw size={24} color={theme.colors.info} />
          <View style={{ flex: 1, gap: theme.spacing.sm }}>
            <AppText variant="sectionTitle">Treino rapido</AppText>
            <AppText color="secondary">{dailyReviewCount} cards para manter hanzi, pinyin e sentido ativos.</AppText>
          </View>
        </View>
        <ToneWaves width={210} />
        <LongziHint size={68} variant="homeReview">Revisao curta segura memoria longa. Longzi fica de olho nessa fila.</LongziHint>
        <AppButton label="Revisar agora" onPress={() => router.push("/(tabs)/review")} variant="secondary" />
      </AppCard>
    </ScreenContainer>
  );
}

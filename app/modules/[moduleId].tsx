import { useLocalSearchParams, useRouter } from "expo-router";
import { Alert, View } from "react-native";
import { ArrowLeft, Clock3, Lock, PlayCircle } from "lucide-react-native";

import { AppButton } from "@/components/base/AppButton";
import { AppCard } from "@/components/base/AppCard";
import { AppText } from "@/components/base/AppText";
import { Badge } from "@/components/base/Badge";
import { ProgressBar } from "@/components/base/ProgressBar";
import { SectionHeader } from "@/components/base/SectionHeader";
import { ErrorState } from "@/components/feedback/ErrorState";
import { BrushStroke, ChinaMountains, HanziPattern, LongziHint, LongziMascotImage } from "@/components/illustrations";
import { LessonCard } from "@/components/learning/LessonCard";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { getLessonsByModule, getModuleById, moduleZeroId } from "@/data/localContent";
import { useLessons, useModule } from "@/features/content";
import { useLocalProgressStore } from "@/store/localProgress";
import { useTheme } from "@/theme/theme";
import type { Lesson } from "@/types";
import { formatEstimatedMinutes, formatPercent } from "@/utils/learning";

function lessonWithState(lesson: Lesson, completedLessonIds: string[], isLessonAvailable: (lessonId: string) => boolean): Lesson {
  if (completedLessonIds.includes(lesson.id)) {
    return { ...lesson, progress: 1, status: "completed" };
  }

  if (isLessonAvailable(lesson.id)) {
    return { ...lesson, progress: 0, status: "available" };
  }

  return { ...lesson, progress: 0, status: "locked" };
}

export default function ModuleScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { moduleId } = useLocalSearchParams<{ moduleId: string }>();
  const moduleQuery = useModule(moduleId);
  const module = moduleQuery.data?.data ?? getModuleById(moduleId);
  const lessonsQuery = useLessons(module?.id);
  const completedLessonIds = useLocalProgressStore((state) => state.completedLessonIds);
  const getModuleProgress = useLocalProgressStore((state) => state.getModuleProgress);
  const getNextLesson = useLocalProgressStore((state) => state.getNextLesson);
  const isLessonAvailable = useLocalProgressStore((state) => state.isLessonAvailable);

  if (!module) {
    return (
      <ScreenContainer>
        <ErrorState title="Modulo nao encontrado" description="Volte para a trilha e tente novamente." />
        <AppButton label="Voltar para trilha" onPress={() => router.push("/(tabs)/learning-path")} />
      </ScreenContainer>
    );
  }

  if (module.id !== moduleZeroId) {
    return (
      <ScreenContainer>
        <AppButton label="Voltar para trilha" onPress={() => router.back()} variant="ghost" icon={<ArrowLeft size={18} color={theme.colors.textPrimary} />} />
        <AppCard tone="achievement">
          <View style={{ alignItems: "center", flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.md }}>
            <View style={{ flex: 1, gap: theme.spacing.sm, minWidth: 220 }}>
              <Lock size={24} color={theme.colors.gold} />
              <AppText variant="hero">{module.title}</AppText>
              <BrushStroke width={180} />
            </View>
            <LongziMascotImage size={104} variant="thinking" />
          </View>
          <AppText color="secondary">{module.description}</AppText>
          <ChinaMountains width={300} />
          <AppText color="secondary">Este modulo ja tem identidade na trilha, mas o conteudo entra em prompt futuro.</AppText>
        </AppCard>
      </ScreenContainer>
    );
  }

  const lessons = (lessonsQuery.data?.data ?? getLessonsByModule(module.id)).map((lesson) => lessonWithState(lesson, completedLessonIds, isLessonAvailable));
  const moduleProgress = getModuleProgress(module.id);
  const nextLesson = getNextLesson();

  return (
    <ScreenContainer>
      <AppButton label="Voltar para trilha" onPress={() => router.back()} variant="ghost" icon={<ArrowLeft size={18} color={theme.colors.textPrimary} />} />
      <AppCard tone="hero">
        <View style={{ alignItems: "center", flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.lg }}>
          <View style={{ flex: 1, gap: theme.spacing.sm, minWidth: 220 }}>
            <Badge label={module.tagline} variant="accent" />
            <AppText variant="hero">{module.title}</AppText>
            <BrushStroke width={190} />
            <AppText color="secondary">{module.description}</AppText>
          </View>
          <LongziMascotImage size={112} variant="proud" />
        </View>
        <HanziPattern compact />
        <LongziHint size={70} variant="teaching">Siga na ordem: cada licao abre uma camada antes da proxima.</LongziHint>
        <View style={{ alignItems: "center", flexDirection: "row", gap: theme.spacing.md }}>
          <Clock3 size={22} color={theme.colors.info} />
          <AppText color="secondary">{lessons.length} licoes - {formatEstimatedMinutes(module.estimatedMinutes)} - {formatPercent(moduleProgress)} concluido.</AppText>
        </View>
        <ProgressBar value={moduleProgress} label="Avanco do modulo" showPercent />
        {nextLesson ? <AppButton label="Continuar modulo" onPress={() => router.push(`/lessons/${nextLesson.id}`)} icon={<PlayCircle size={18} color="#FFFFFF" />} /> : null}
      </AppCard>

      <SectionHeader title="Licoes do Modulo 0" description="Cada card mostra status, tempo e recompensa." />
      {lessons.map((lesson) => (
        <LessonCard
          key={lesson.id}
          lesson={lesson}
          onPress={() => {
            if (lesson.status === "locked") {
              Alert.alert("Licao bloqueada", "Conclua a licao anterior para continuar.");
              return;
            }

            router.push(`/lessons/${lesson.id}`);
          }}
        />
      ))}
    </ScreenContainer>
  );
}

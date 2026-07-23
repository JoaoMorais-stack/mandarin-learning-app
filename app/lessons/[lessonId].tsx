import { useLocalSearchParams, useRouter } from "expo-router";
import { ArrowLeft, CheckCircle2, Lightbulb, ListChecks, MessageCircleWarning, Sparkles, Star } from "lucide-react-native";
import { View } from "react-native";

import { AppButton } from "@/components/base/AppButton";
import { AppCard } from "@/components/base/AppCard";
import { AppText } from "@/components/base/AppText";
import { Badge } from "@/components/base/Badge";
import { ProgressBar } from "@/components/base/ProgressBar";
import { SectionHeader } from "@/components/base/SectionHeader";
import { ErrorState } from "@/components/feedback/ErrorState";
import { BrushStroke, HanziPattern, LongziHint, LongziMascotImage, ToneWaves } from "@/components/illustrations";
import { HanziCard } from "@/components/learning/HanziCard";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { getLessonById, getQuizForLesson, getSectionsByLesson, localCharacters, localPhrases, localVocabulary } from "@/data/localContent";
import { useLesson, useLessonQuiz, useLessonSections } from "@/features/content";
import { getLessonLongziVariant } from "@/features/mascot";
import { useLocalProgressStore } from "@/store/localProgress";
import { useTheme } from "@/theme/theme";
import type { LessonSection } from "@/types";

function textFromContent(content: Record<string, unknown> | undefined, key: string) {
  const value = content?.[key];
  return typeof value === "string" ? value : undefined;
}

function toneForSection(sectionType: LessonSection["sectionType"]) {
  if (sectionType === "common_mistake") {
    return "warm" as const;
  }

  if (sectionType === "example") {
    return "lesson" as const;
  }

  if (sectionType === "mini_exercise") {
    return "quiz" as const;
  }

  if (sectionType === "summary") {
    return "achievement" as const;
  }

  return "default" as const;
}

function SectionIcon({ sectionType }: { sectionType: LessonSection["sectionType"] }) {
  const theme = useTheme();

  if (sectionType === "common_mistake") {
    return <MessageCircleWarning size={22} color={theme.colors.warning} />;
  }

  if (sectionType === "mini_exercise") {
    return <ListChecks size={22} color={theme.colors.audio} />;
  }

  if (sectionType === "summary") {
    return <CheckCircle2 size={22} color={theme.colors.success} />;
  }

  return <Lightbulb size={22} color={theme.colors.primary} />;
}

export default function LessonScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { lessonId } = useLocalSearchParams<{ lessonId: string }>();
  const lessonQuery = useLesson(lessonId);
  const lesson = lessonQuery.data?.data ?? getLessonById(lessonId);
  const sectionsQuery = useLessonSections(lesson?.id);
  const quizQuery = useLessonQuiz(lesson?.id);
  const completeLesson = useLocalProgressStore((state) => state.completeLesson);
  const completedLessonIds = useLocalProgressStore((state) => state.completedLessonIds);
  const isFavorite = useLocalProgressStore((state) => state.isFavorite);
  const toggleFavorite = useLocalProgressStore((state) => state.toggleFavorite);

  if (!lesson) {
    return (
      <ScreenContainer>
        <ErrorState title="Licao nao encontrada" description="Volte para a trilha e tente novamente." />
        <AppButton label="Voltar" onPress={() => router.back()} />
      </ScreenContainer>
    );
  }

  const isCompleted = completedLessonIds.includes(lesson.id);
  const sections = sectionsQuery.data?.data ?? getSectionsByLesson(lesson.id);
  const quiz = quizQuery.data?.data ?? getQuizForLesson(lesson.id);
  const characters = localCharacters.filter((character) => lesson.characterIds.includes(character.id));
  const vocabulary = localVocabulary.filter((item) => lesson.vocabularyIds.includes(item.id));
  const phrases = localPhrases.filter((phrase) => lesson.phraseIds.includes(phrase.id));

  return (
    <ScreenContainer>
      <AppButton label="Voltar" onPress={() => router.back()} variant="ghost" icon={<ArrowLeft size={18} color={theme.colors.textPrimary} />} />
      <AppCard tone="hero">
        <View style={{ alignItems: "center", flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.lg }}>
          <View style={{ flex: 1, gap: theme.spacing.sm, minWidth: 220 }}>
            <Badge label={`${lesson.estimatedMinutes} min`} variant={isCompleted ? "success" : "info"} />
            <AppText variant="hero">{lesson.title}</AppText>
            <BrushStroke width={180} />
            <AppText color="secondary">{lesson.objective}</AppText>
          </View>
          <LongziMascotImage size={112} variant={getLessonLongziVariant("header", lesson.id)} />
        </View>
        <ProgressBar value={isCompleted ? 1 : 0.35} label="Progresso da licao" showPercent />
      </AppCard>

      <AppCard tone="lesson">
        <View style={{ flexDirection: "row", gap: theme.spacing.md }}>
          <Sparkles size={22} color={theme.colors.gold} />
          <View style={{ flex: 1, gap: theme.spacing.sm }}>
            <AppText variant="sectionTitle">Ideia central</AppText>
            <AppText color="secondary">{lesson.summary}</AppText>
          </View>
        </View>
      </AppCard>

      {sections.map((section) => {
        const hanzi = textFromContent(section.content, "hanzi");
        const pinyin = textFromContent(section.content, "pinyin");
        const translationPt = textFromContent(section.content, "translationPt");
        const prompt = textFromContent(section.content, "prompt");
        const answer = textFromContent(section.content, "answer");

        return (
          <AppCard key={section.id} tone={toneForSection(section.sectionType)}>
            <View style={{ flexDirection: "row", gap: theme.spacing.md }}>
              <SectionIcon sectionType={section.sectionType} />
              <View style={{ flex: 1, gap: theme.spacing.sm }}>
                <Badge label={section.sectionType.replace("_", " ")} variant={section.sectionType === "common_mistake" ? "warning" : "default"} />
                <AppText variant="sectionTitle">{section.title}</AppText>
                <AppText color="secondary">{section.bodyPtbr}</AppText>
              </View>
            </View>
            {section.sectionType === "common_mistake" ? (
              <LongziHint size={68} variant={getLessonLongziVariant("mistake", section.id)}>Esse tropeco e normal. Separe som, escrita e sentido antes de tentar decorar tudo junto.</LongziHint>
            ) : null}
            {section.sectionType === "mini_exercise" ? (
              <LongziHint size={68} variant={getLessonLongziVariant("tip", section.id)}>Pense em uma camada por vez e responda antes de olhar a resposta esperada.</LongziHint>
            ) : null}
            {section.sectionType === "summary" ? (
              <LongziHint size={68} variant={getLessonLongziVariant("summary", section.id)}>Voce consegue. O resumo serve para fechar a ideia, nao para correr.</LongziHint>
            ) : null}
            {hanzi ? (
              <LongziHint size={62} variant={getLessonLongziVariant("hanzi", section.id)}>Olhe para o hanzi como forma e sentido antes de correr para a traducao.</LongziHint>
            ) : null}
            {hanzi ? (
              <View style={{ alignItems: "center", gap: theme.spacing.xs, paddingVertical: theme.spacing.sm }}>
                <AppText variant="hanziLarge">{hanzi}</AppText>
                <AppText variant="pinyin" color="accent">{pinyin}</AppText>
                <AppText color="secondary">{translationPt}</AppText>
              </View>
            ) : null}
            {prompt ? (
              <AppCard tone="review">
                <AppText variant="label">{prompt}</AppText>
                <AppText color="secondary">Resposta esperada: {answer}</AppText>
              </AppCard>
            ) : null}
          </AppCard>
        );
      })}

      <SectionHeader title="Hanzi em foco" description="Salve favoritos para revisar depois." />
      {characters.map((character) => (
        <View key={character.id} style={{ gap: theme.spacing.sm }}>
          <HanziCard character={character} />
          <AppButton
            label={isFavorite("character", character.id) ? "Remover dos favoritos" : "Favoritar hanzi"}
            onPress={() => toggleFavorite("character", character.id)}
            variant="secondary"
            icon={<Star size={18} color={theme.colors.favorite} />}
          />
        </View>
      ))}

      <SectionHeader title="Vocabulos e frases" />
      <AppCard tone="review">
        <HanziPattern compact />
        {vocabulary.map((item) => (
          <View key={item.id} style={{ gap: theme.spacing.xs }}>
            <AppText variant="subtitle">{item.hanzi} - {item.pinyin}</AppText>
            <AppText color="secondary">{item.meaningPt}. {item.examplePt}</AppText>
          </View>
        ))}
        {phrases.map((phrase) => (
          <View key={phrase.id} style={{ gap: theme.spacing.xs }}>
            <AppText variant="subtitle">{phrase.hanzi} - {phrase.pinyin}</AppText>
            <AppText color="secondary">{phrase.translationPt}</AppText>
          </View>
        ))}
      </AppCard>

      <AppCard tone="achievement">
        <View style={{ flexDirection: "row", gap: theme.spacing.md }}>
          <ListChecks size={22} color={theme.colors.gold} />
          <View style={{ flex: 1, gap: theme.spacing.sm }}>
            <AppText variant="sectionTitle">Fechar a licao</AppText>
            <AppText color="secondary">Concluir salva progresso local, XP, streak e libera a proxima licao.</AppText>
          </View>
        </View>
        <ToneWaves width={220} />
        <LongziHint size={72} variant={getLessonLongziVariant("complete", lesson.id)}>Quando concluir, o app salva XP, streak e libera o proximo passo localmente.</LongziHint>
        {quiz ? <AppButton label="Fazer quiz" onPress={() => router.push(`/quiz/${quiz.id}`)} /> : null}
        <AppButton
          label={isCompleted ? "Licao concluida" : "Concluir licao"}
          onPress={() => completeLesson(lesson.id, lesson.xpReward)}
          variant={isCompleted ? "secondary" : "primary"}
          icon={<CheckCircle2 size={18} color={isCompleted ? theme.colors.primary : "#FFFFFF"} />}
        />
      </AppCard>
    </ScreenContainer>
  );
}

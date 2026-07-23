import { useLocalSearchParams, useRouter } from "expo-router";
import { CheckCircle2, XCircle } from "lucide-react-native";
import { useMemo, useState } from "react";
import { View } from "react-native";

import { AppButton } from "@/components/base/AppButton";
import { AppCard } from "@/components/base/AppCard";
import { AppText } from "@/components/base/AppText";
import { Badge } from "@/components/base/Badge";
import { ProgressBar } from "@/components/base/ProgressBar";
import { ErrorState } from "@/components/feedback/ErrorState";
import { LongziHint, LongziMascotImage, ToneWaves } from "@/components/illustrations";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { getQuizByIdOrLessonId, getQuestionsForQuiz } from "@/data/localContent";
import { useQuiz, useQuizQuestions } from "@/features/content";
import { getQuizLongziVariant } from "@/features/mascot";
import { useLocalProgressStore } from "@/store/localProgress";
import { useTheme } from "@/theme/theme";
import { formatPercent } from "@/utils/learning";

export default function QuizScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { quizId } = useLocalSearchParams<{ quizId: string }>();
  const completeQuiz = useLocalProgressStore((state) => state.completeQuiz);
  const quizQuery = useQuiz(quizId);
  const quiz = quizQuery.data?.data ?? getQuizByIdOrLessonId(quizId);
  const questionsQuery = useQuizQuestions(quiz?.id);
  const remoteQuestions = questionsQuery.data?.data;
  const questions = useMemo(() => remoteQuestions ?? (quiz ? getQuestionsForQuiz(quiz.id) : []), [quiz, remoteQuestions]);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const question = questions[currentIndex];

  if (!quiz || !question) {
    return (
      <ScreenContainer>
        <ErrorState title="Quiz nao encontrado" description="Volte para a licao e tente novamente." />
        <AppButton label="Voltar" onPress={() => router.back()} />
      </ScreenContainer>
    );
  }

  const activeQuiz = quiz;
  const hasAnswered = selectedOptionIndex !== null;
  const isCorrect = selectedOptionIndex === question.correctOptionIndex;
  const projectedAnswers = hasAnswered ? [...answers, isCorrect] : answers;
  const scorePercent = questions.length > 0 ? projectedAnswers.filter(Boolean).length / questions.length : 0;
  const progress = finished ? 1 : (currentIndex + (hasAnswered ? 1 : 0)) / questions.length;

  function handleNext() {
    if (!hasAnswered) {
      return;
    }

    const nextAnswers = [...answers, isCorrect];
    setAnswers(nextAnswers);

    if (currentIndex >= questions.length - 1) {
      const finalScore = nextAnswers.filter(Boolean).length / questions.length;
      completeQuiz(activeQuiz.id, activeQuiz.lessonId, finalScore);
      setFinished(true);
      return;
    }

    setCurrentIndex((current) => current + 1);
    setSelectedOptionIndex(null);
  }

  if (finished) {
    const correctCount = answers.filter(Boolean).length;

    return (
      <ScreenContainer>
        <AppCard tone="achievement">
          <View style={{ alignItems: "center", gap: theme.spacing.md }}>
            <LongziMascotImage size={142} variant={getQuizLongziVariant({ scorePercent, state: "result" })} />
            <Badge label="quiz finalizado" variant={scorePercent >= 0.6 ? "success" : "warning"} />
            <AppText variant="hero" align="center">{scorePercent >= 0.6 ? "Boa conquista" : "Quase la"}</AppText>
            <AppText color="secondary" align="center">
              {correctCount}/{questions.length} respostas certas. Pontuacao: {formatPercent(scorePercent)}.
            </AppText>
            <ProgressBar value={scorePercent} label="Resultado" showPercent />
          </View>
        </AppCard>
        <AppButton label="Voltar para Home" onPress={() => router.replace("/(tabs)/home")} />
        {activeQuiz.lessonId ? <AppButton label="Rever licao" onPress={() => router.push(`/lessons/${activeQuiz.lessonId}`)} variant="secondary" /> : null}
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <Badge label={question.questionType ?? "multipla escolha"} variant="info" />
      <AppText variant="hero">Pergunta {currentIndex + 1}/{questions.length}</AppText>
      <ProgressBar value={progress} label={activeQuiz.title} showPercent />

      <AppCard tone="quiz">
        <ToneWaves width={210} />
        <AppText variant="sectionTitle">{question.prompt}</AppText>
        {question.helperText ? <AppText color="secondary">{question.helperText}</AppText> : null}
        {question.options.map((option, index) => {
          const selected = selectedOptionIndex === index;
          const correct = question.correctOptionIndex === index;
          const variant = hasAnswered && correct ? "secondary" : selected ? "primary" : "ghost";

          return (
            <AppButton key={option} label={option} onPress={() => setSelectedOptionIndex(index)} variant={variant} disabled={hasAnswered} />
          );
        })}
      </AppCard>

      {hasAnswered ? (
        <AppCard tone={isCorrect ? "success" : "warm"}>
          <View style={{ flexDirection: "row", gap: theme.spacing.md }}>
            {isCorrect ? <CheckCircle2 size={24} color={theme.colors.success} /> : <XCircle size={24} color={theme.colors.warning} />}
            <View style={{ flex: 1, gap: theme.spacing.sm }}>
              <AppText variant="sectionTitle">{isCorrect ? "Correto" : "Ainda nao"}</AppText>
              <AppText color="secondary">{question.explanationPt}</AppText>
            </View>
          </View>
          <LongziHint size={68} variant={getQuizLongziVariant({ isCorrect, state: "answer" })}>
            {isCorrect ? "Boa. Agora avance antes que a memoria esfrie." : "Sem drama: leia a explicacao e tente perceber qual camada confundiu voce."}
          </LongziHint>
          <AppButton label={currentIndex >= questions.length - 1 ? "Finalizar quiz" : "Proxima pergunta"} onPress={handleNext} />
        </AppCard>
      ) : (
        <AppText color="secondary">Escolha uma alternativa para ver o feedback.</AppText>
      )}
    </ScreenContainer>
  );
}

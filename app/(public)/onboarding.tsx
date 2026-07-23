import { useRouter } from "expo-router";
import { BookOpen, Languages, MapPinned, Radar, Waves } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { AppButton } from "@/components/base/AppButton";
import { AppCard } from "@/components/base/AppCard";
import { AppText } from "@/components/base/AppText";
import { Badge } from "@/components/base/Badge";
import { ProgressBar } from "@/components/base/ProgressBar";
import { BrushStroke, ChinaMountains, LongziMascotImage, ToneWaves } from "@/components/illustrations";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { useTheme } from "@/theme/theme";

const slides = [
  {
    icon: MapPinned,
    title: "Mandarim sem comecar perdido",
    text: "Voce segue uma ordem: mapa mental, som, tons, hanzi e frases curtas.",
    example: "Mapa primeiro, volume depois."
  },
  {
    icon: Radar,
    title: "Chines nao funciona como portugues",
    text: "O app evita a armadilha de procurar alfabeto onde existe outro sistema.",
    example: "Som, forma e sentido andam juntos."
  },
  {
    icon: Languages,
    title: "Pinyin mostra o som",
    text: "Pinyin e guia de pronuncia, nao traducao e nem substituto do hanzi.",
    example: "人  |  ren  |  pessoa"
  },
  {
    icon: Waves,
    title: "Tons mudam significado",
    text: "O contorno da voz faz parte da palavra. Voce aprende isso cedo, sem pressa.",
    example: "ma1 / ma3 / ma4"
  },
  {
    icon: BookOpen,
    title: "Hanzi tem logica",
    text: "Caracteres entram aos poucos, com exemplos curtos e revisao visual.",
    example: "人 口 日 水 火"
  }
];

function SlideArt({ index }: { index: number }) {
  if (index === 0) {
    return <LongziMascotImage size={150} variant="greeting" />;
  }

  if (index === 2) {
    return <LongziMascotImage size={150} variant="teaching" />;
  }

  if (index === 3) {
    return (
      <View style={{ alignItems: "center", gap: 8 }}>
        <LongziMascotImage size={126} variant="thinking" />
        <ToneWaves />
      </View>
    );
  }

  if (index === 4) {
    return (
      <View style={{ alignItems: "center", gap: 8 }}>
        <LongziMascotImage size={132} variant="culture" />
        <ChinaMountains width={260} />
      </View>
    );
  }

  return <LongziMascotImage size={140} variant="thinking" />;
}

export default function OnboardingScreen() {
  const router = useRouter();
  const theme = useTheme();
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const Icon = slide.icon;
  const isLast = index === slides.length - 1;

  return (
    <ScreenContainer>
      <Badge label={`${index + 1}/${slides.length}`} variant="accent" />
      <ProgressBar value={(index + 1) / slides.length} label="Onboarding" showPercent />

      <AppCard tone="hero">
        <View style={{ alignItems: "center", gap: theme.spacing.md }}>
          <SlideArt index={index} />
          <View style={{ alignItems: "center" }}>
            <AppText variant="hero" align="center">{slide.title}</AppText>
            <BrushStroke width={170} />
          </View>
          <AppText color="secondary" align="center">{slide.text}</AppText>
        </View>
      </AppCard>

      <AppCard tone={index === 3 ? "quiz" : "lesson"}>
        <View style={{ flexDirection: "row", gap: theme.spacing.md }}>
          <Icon size={24} color={index === 3 ? theme.colors.seal : theme.colors.primary} />
          <View style={{ flex: 1, gap: theme.spacing.xs }}>
            <AppText variant="sectionTitle">Exemplo visual</AppText>
            <AppText color="secondary">{slide.example}</AppText>
          </View>
        </View>
      </AppCard>

      <AppButton label={isLast ? "Comecar" : "Continuar"} onPress={() => (isLast ? router.push("/(tabs)/home") : setIndex((current) => current + 1))} />
      <AppButton label="Entrar" onPress={() => router.push("/(public)/login")} variant="secondary" />
      <AppButton label="Ver app em modo demo" onPress={() => router.push("/(tabs)/home")} variant="ghost" />
    </ScreenContainer>
  );
}

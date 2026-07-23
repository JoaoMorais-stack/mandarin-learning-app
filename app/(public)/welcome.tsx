import { useRouter } from "expo-router";
import { BookOpenCheck, Compass, Map, Sparkles } from "lucide-react-native";
import { View } from "react-native";

import { AppButton } from "@/components/base/AppButton";
import { AppCard } from "@/components/base/AppCard";
import { AppText } from "@/components/base/AppText";
import { Badge } from "@/components/base/Badge";
import { ProgressBar } from "@/components/base/ProgressBar";
import { BrushStroke, ChinaMountains, HanziPattern, LanternAccent, LongziMascotImage } from "@/components/illustrations";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { APP_NAME } from "@/constants/app";
import { localLessons } from "@/data/localContent";
import { getWelcomeLongziVariant } from "@/features/mascot";
import { useTheme } from "@/theme/theme";

export default function WelcomeScreen() {
  const router = useRouter();
  const theme = useTheme();
  const welcomeVariant = getWelcomeLongziVariant();

  return (
    <ScreenContainer>
      <AppCard tone="hero">
        <View style={{ alignItems: "center", flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.lg }}>
          <View style={{ flex: 1, gap: theme.spacing.md, minWidth: 220 }}>
            <Badge label="Linha Clara" variant="info" />
            <View>
              <AppText variant="hero">{APP_NAME}</AppText>
              <BrushStroke width={190} />
            </View>
            <AppText color="secondary">
              Aprenda mandarim do zero com um mapa claro, progresso local e uma trilha feita para brasileiros.
            </AppText>
          </View>
          <View style={{ alignItems: "center", minWidth: 150 }}>
            <LongziMascotImage size={150} variant={welcomeVariant} />
            <AppText variant="caption" color="accent">Longzi, seu guia de jade</AppText>
          </View>
        </View>
        <ChinaMountains width={320} />
      </AppCard>

      <AppCard tone="lesson">
        <View style={{ flexDirection: "row", gap: theme.spacing.md }}>
          <Compass size={28} color={theme.colors.primary} />
          <View style={{ flex: 1, gap: theme.spacing.sm }}>
            <AppText variant="sectionTitle">Mandarim sem se perder</AppText>
            <AppText color="secondary">
              Comece entendendo som, pinyin, tons, hanzi e significado antes de decorar listas soltas.
            </AppText>
            <ProgressBar value={0.25} label={`${localLessons.length} licoes locais prontas`} showPercent />
          </View>
        </View>
      </AppCard>

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.md }}>
        <View style={{ flex: 1, minWidth: 180 }}>
          <AppCard tone="achievement">
            <Sparkles size={24} color={theme.colors.gold} />
            <AppText variant="sectionTitle">Progresso vivo</AppText>
            <AppText color="secondary">XP, nivel, streak e quiz local.</AppText>
          </AppCard>
        </View>
        <View style={{ flex: 1, minWidth: 180 }}>
          <AppCard tone="review">
            <Map size={24} color={theme.colors.info} />
            <AppText variant="sectionTitle">Trilha visual</AppText>
            <AppText color="secondary">9 modulos com caminho claro.</AppText>
          </AppCard>
        </View>
      </View>

      <AppCard>
        <View style={{ alignItems: "center", flexDirection: "row", gap: theme.spacing.md }}>
          <LanternAccent size={62} />
          <View style={{ flex: 1, gap: theme.spacing.sm }}>
            <AppText variant="sectionTitle">Veja a logica antes da pressa</AppText>
            <HanziPattern compact />
          </View>
        </View>
      </AppCard>

      <AppButton label="Comecar" onPress={() => router.push("/(public)/onboarding")} />
      <AppButton label="Entrar" onPress={() => router.push("/(public)/login")} variant="secondary" icon={<BookOpenCheck size={18} color={theme.colors.primary} />} />
      <AppButton label="Ver app em modo demo" onPress={() => router.push("/(tabs)/home")} variant="ghost" />
    </ScreenContainer>
  );
}

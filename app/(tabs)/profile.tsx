import { useRouter } from "expo-router";
import { LogOut, Settings, Star, Trophy, UserRound } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { AppButton } from "@/components/base/AppButton";
import { AppCard } from "@/components/base/AppCard";
import { AppText } from "@/components/base/AppText";
import { Badge } from "@/components/base/Badge";
import { ProgressBar } from "@/components/base/ProgressBar";
import { StatCard } from "@/components/base/StatCard";
import { BrushStroke, LongziMascotImage } from "@/components/illustrations";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { mockUserProfile, moduleZeroId } from "@/data/localContent";
import { useAuth } from "@/features/auth";
import { useLocalProgressStore } from "@/store/localProgress";
import { useTheme } from "@/theme/theme";
import { formatXp } from "@/utils/learning";

export default function ProfileScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { isAuthenticated, isConfigured, signOut, user } = useAuth();
  const dailyGoalMinutes = useLocalProgressStore((state) => state.dailyGoalMinutes);
  const favoriteItems = useLocalProgressStore((state) => state.favoriteItems);
  const getModuleProgress = useLocalProgressStore((state) => state.getModuleProgress);
  const level = useLocalProgressStore((state) => state.level);
  const pendingSyncQueue = useLocalProgressStore((state) => state.pendingSyncQueue);
  const progressMode = useLocalProgressStore((state) => state.progressMode);
  const streakDays = useLocalProgressStore((state) => state.streakDays);
  const studiedMinutesToday = useLocalProgressStore((state) => state.studiedMinutesToday);
  const syncStatus = useLocalProgressStore((state) => state.syncStatus);
  const xp = useLocalProgressStore((state) => state.xp);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [authMessage, setAuthMessage] = useState<string | null>(null);
  const displayName = user?.displayName ?? user?.email?.split("@")[0] ?? mockUserProfile.displayName;
  const accountLabel = isConfigured ? (isAuthenticated ? "sessao ativa" : "visitante") : "perfil demo";
  const moduleProgress = getModuleProgress(moduleZeroId);

  async function handleSignOut() {
    setAuthMessage(null);

    if (!isConfigured || !isAuthenticated) {
      router.replace("/(public)/welcome");
      return;
    }

    setIsSigningOut(true);
    const result = await signOut();
    setIsSigningOut(false);

    if (result.ok) {
      router.replace("/(public)/welcome");
      return;
    }

    setAuthMessage(result.message ?? "Nao foi possivel sair da conta agora.");
  }

  return (
    <ScreenContainer>
      <AppCard tone="hero">
        <View style={{ alignItems: "center", gap: theme.spacing.sm }}>
          <LongziMascotImage size={132} variant="happy" />
          <UserRound size={26} color={theme.colors.primary} />
          <AppText variant="hero" align="center">{displayName}</AppText>
          <BrushStroke width={150} />
          <AppText color="secondary" align="center">Nivel {level} - {formatXp(xp)}</AppText>
          <Badge label={accountLabel} variant={isAuthenticated ? "success" : "info"} />
        </View>
      </AppCard>

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.md }}>
        <View style={{ flex: 1, minWidth: 160 }}>
          <StatCard label="Sequencia" value={`${streakDays} dias`} detail="Progresso local." tone="warm" icon={<Trophy size={24} color={theme.colors.warning} />} />
        </View>
        <View style={{ flex: 1, minWidth: 160 }}>
          <StatCard label="Favoritos" value={`${favoriteItems.length}`} detail="Itens salvos." tone="cool" icon={<Star size={24} color={theme.colors.favorite} />} />
        </View>
      </View>

      <AppCard tone="lesson">
        <AppText variant="sectionTitle">Meta diaria</AppText>
        <AppText color="secondary">{dailyGoalMinutes} minutos por dia. Hoje: {studiedMinutesToday} min.</AppText>
        <ProgressBar value={studiedMinutesToday / dailyGoalMinutes} showPercent />
      </AppCard>

      <AppCard tone="review">
        <AppText variant="sectionTitle">Modulo atual</AppText>
        <AppText color="secondary">Mapa do Mandarim com progresso local.</AppText>
        <ProgressBar value={moduleProgress} showPercent />
      </AppCard>

      <AppCard tone="cool">
        <Badge label={`modo ${progressMode}`} variant={syncStatus === "synced" ? "success" : "info"} />
        <AppText variant="sectionTitle">Sincronizacao</AppText>
        <AppText color="secondary">Status: {syncStatus}. Pendencias locais: {pendingSyncQueue.length}.</AppText>
      </AppCard>

      <AppCard>
        <AppText variant="sectionTitle">Conta</AppText>
        <AppText color="secondary">{user?.email ?? "Dados locais do modo demo."}</AppText>
        {authMessage ? <AppText color="danger">{authMessage}</AppText> : null}
        <AppButton
          icon={<LogOut size={18} color={isAuthenticated ? "#FFFFFF" : theme.colors.primary} />}
          label={isAuthenticated ? "Sair da conta" : "Ir para entrada"}
          loading={isSigningOut}
          onPress={() => {
            void handleSignOut();
          }}
          variant={isAuthenticated ? "danger" : "secondary"}
        />
      </AppCard>

      <AppButton label="Editar perfil" onPress={() => router.push("/edit-profile")} />
      <AppButton label="Favoritos" icon={<Star size={18} color={theme.colors.favorite} />} onPress={() => router.push("/favorites")} variant="secondary" />
      <AppButton label="Configuracoes" icon={<Settings size={18} color={theme.colors.textPrimary} />} onPress={() => router.push("/settings")} variant="ghost" />
    </ScreenContainer>
  );
}

import { useRouter } from "expo-router";
import { LogOut, Moon, RotateCcw, Sun, SunMoon } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { AppButton } from "@/components/base/AppButton";
import { AppCard } from "@/components/base/AppCard";
import { AppText } from "@/components/base/AppText";
import { Badge } from "@/components/base/Badge";
import { ProgressBar } from "@/components/base/ProgressBar";
import { LongziHint, LongziMascotImage } from "@/components/illustrations";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { useAuth } from "@/features/auth";
import { useAppPreferencesStore } from "@/store/appPreferences";
import { useLocalProgressStore } from "@/store/localProgress";
import { useTheme } from "@/theme/theme";

export default function SettingsScreen() {
  const router = useRouter();
  const theme = useTheme();
  const themeMode = useAppPreferencesStore((state) => state.themeMode);
  const setThemeMode = useAppPreferencesStore((state) => state.setThemeMode);
  const { isAuthenticated, isConfigured, signOut, user } = useAuth();
  const dailyGoalMinutes = useLocalProgressStore((state) => state.dailyGoalMinutes);
  const lastSyncedAt = useLocalProgressStore((state) => state.lastSyncedAt);
  const pendingSyncQueue = useLocalProgressStore((state) => state.pendingSyncQueue);
  const progressMode = useLocalProgressStore((state) => state.progressMode);
  const resetLocalProgress = useLocalProgressStore((state) => state.resetLocalProgress);
  const studiedMinutesToday = useLocalProgressStore((state) => state.studiedMinutesToday);
  const syncStatus = useLocalProgressStore((state) => state.syncStatus);
  const xp = useLocalProgressStore((state) => state.xp);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [authMessage, setAuthMessage] = useState<string | null>(null);
  const [resetMessage, setResetMessage] = useState<string | null>(null);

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
        <View style={{ alignItems: "center", flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.lg }}>
          <View style={{ flex: 1, gap: theme.spacing.sm, minWidth: 220 }}>
            <AppText variant="hero">Configuracoes</AppText>
            <AppText color="secondary">Tema, Supabase, progresso local e atalhos legais.</AppText>
          </View>
          <LongziMascotImage size={104} variant="sleeping" />
        </View>
      </AppCard>

      <AppCard tone="lesson">
        <Badge label={`tema atual: ${themeMode}`} variant="info" />
        <AppText variant="sectionTitle">Aparencia</AppText>
        <AppText color="secondary">Escolha como a interface deve resolver luz, contraste e leitura.</AppText>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.sm }}>
          <AppButton label="Sistema" onPress={() => setThemeMode("system")} variant="ghost" icon={<SunMoon size={17} color={theme.colors.textPrimary} />} />
          <AppButton label="Claro" onPress={() => setThemeMode("light")} variant="secondary" icon={<Sun size={17} color={theme.colors.primary} />} />
          <AppButton label="Escuro" onPress={() => setThemeMode("dark")} variant="secondary" icon={<Moon size={17} color={theme.colors.primary} />} />
        </View>
      </AppCard>

      <AppCard tone="cool">
        <Badge label={isConfigured ? (isAuthenticated ? "supabase conectado" : "supabase configurado") : "modo demo sem .env"} variant={isConfigured ? "success" : "info"} />
        <AppText variant="sectionTitle">Conta</AppText>
        <AppText color="secondary">{user?.email ?? "O app esta funcionando sem sessao e sem exigir Supabase para testar."}</AppText>
        <LongziHint size={64} variant="settings">Sem Supabase configurado, Longzi mantem o treino local seguro neste aparelho.</LongziHint>
        {authMessage ? <AppText color="danger">{authMessage}</AppText> : null}
        <AppButton
          icon={<LogOut size={18} color={isAuthenticated ? "#FFFFFF" : theme.colors.primary} />}
          label={isAuthenticated ? "Sair da conta" : "Voltar para entrada"}
          loading={isSigningOut}
          onPress={() => {
            void handleSignOut();
          }}
          variant={isAuthenticated ? "danger" : "secondary"}
        />
      </AppCard>

      <AppCard tone="warm">
        <Badge label={`progresso ${progressMode}`} variant="warning" />
        <AppText variant="sectionTitle">Progresso local</AppText>
        <AppText color="secondary">{xp} XP salvos neste aparelho. Meta de hoje: {studiedMinutesToday}/{dailyGoalMinutes} min.</AppText>
        <AppText color="secondary">Sincronizacao: {syncStatus}. Pendencias: {pendingSyncQueue.length}{lastSyncedAt ? `. Ultima sincronizacao: ${lastSyncedAt}` : ""}.</AppText>
        <LongziHint size={64} variant="homeLateNight">Resetar apaga somente o progresso local deste app.</LongziHint>
        <ProgressBar value={studiedMinutesToday / dailyGoalMinutes} showPercent />
        {resetMessage ? <AppText color="success">{resetMessage}</AppText> : null}
        <AppButton
          icon={<RotateCcw size={18} color="#FFFFFF" />}
          label="Resetar progresso local"
          onPress={() => {
            resetLocalProgress();
            setResetMessage("Progresso local resetado.");
          }}
          variant="danger"
        />
      </AppCard>

      <AppButton label="Politica de privacidade" onPress={() => router.push("/legal/privacy-policy")} />
      <AppButton label="Termos de uso" onPress={() => router.push("/legal/terms")} variant="secondary" />
      <AppButton label="Apagar conta" onPress={() => router.push("/legal/delete-account")} variant="danger" />
    </ScreenContainer>
  );
}

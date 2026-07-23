import { useRouter } from "expo-router";
import { Alert, View } from "react-native";

import { AppCard } from "@/components/base/AppCard";
import { AppText } from "@/components/base/AppText";
import { Badge } from "@/components/base/Badge";
import { ProgressBar } from "@/components/base/ProgressBar";
import { SectionHeader } from "@/components/base/SectionHeader";
import { BrushStroke, ChinaMountains, LanternAccent, LongziHint, LongziMascotImage } from "@/components/illustrations";
import { ModuleCard } from "@/components/learning/ModuleCard";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { localModules, moduleZeroId } from "@/data/localContent";
import { useModules } from "@/features/content";
import { useLocalProgressStore } from "@/store/localProgress";
import { useTheme } from "@/theme/theme";
import type { Module } from "@/types";

function moduleWithLocalState(module: Module, getModuleProgress: (moduleId: string) => number): Module {
  const progress = getModuleProgress(module.id);
  const isModuleZero = module.id === moduleZeroId;
  const status = progress >= 1 ? "completed" : isModuleZero ? "in_progress" : "locked";

  return { ...module, progress, status };
}

export default function LearningPathScreen() {
  const router = useRouter();
  const theme = useTheme();
  const getModuleProgress = useLocalProgressStore((state) => state.getModuleProgress);
  const modulesQuery = useModules();
  const baseModules = modulesQuery.data?.data ?? localModules;
  const modules = baseModules.map((module) => moduleWithLocalState(module, getModuleProgress));
  const currentModule = modules.find((module) => module.status === "in_progress") ?? modules[0];
  const moduleZeroProgress = getModuleProgress(moduleZeroId);

  return (
    <ScreenContainer>
      <AppCard tone="hero">
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.md }}>
          <View style={{ flex: 1, gap: theme.spacing.sm, minWidth: 220 }}>
            <Badge label={modulesQuery.data?.source === "supabase" ? "jornada Supabase" : "jornada local"} variant={modulesQuery.data?.source === "supabase" ? "success" : "info"} />
            <AppText variant="hero">Trilha Linha Clara</AppText>
            <BrushStroke width={180} />
            <AppText color="secondary">Uma jornada visual de 9 modulos. O Modulo 0 esta aberto; os proximos aparecem como destino.</AppText>
          </View>
          <View style={{ alignItems: "center", gap: theme.spacing.xs }}>
            <LongziMascotImage size={106} variant="culture" />
            <LanternAccent size={62} />
          </View>
        </View>
        <ChinaMountains width={320} />
        <ProgressBar value={moduleZeroProgress} label={`Modulo atual: ${currentModule.title}`} showPercent />
      </AppCard>

      <SectionHeader title="Caminho de estudo" description="Bloqueados indicam proximas conquistas, nao telas mortas." />
      <View style={{ gap: theme.spacing.lg }}>
        {modules.map((module, index) => (
          <View key={module.id} style={{ gap: theme.spacing.sm }}>
            <Badge label={index === 0 ? "agora" : index === 1 ? "proximo" : "em breve"} variant={index === 0 ? "accent" : "default"} />
            <ModuleCard
              module={module}
              onPress={() => {
                if (module.status === "locked") {
                  Alert.alert("Modulo bloqueado", "Conclua o Mapa do Mandarim para liberar a proxima etapa.");
                  return;
                }

                router.push(`/modules/${module.id}`);
              }}
            />
            {module.status === "locked" && index === 1 ? (
              <LongziHint size={66} variant="dashboardEmpty">Este destino abre quando o mapa inicial estiver firme.</LongziHint>
            ) : null}
          </View>
        ))}
      </View>
    </ScreenContainer>
  );
}

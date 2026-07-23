import { useColorScheme } from "react-native";

import { useAppPreferencesStore } from "@/store/appPreferences";
import { darkColors, lightColors } from "./colors";
import { radii, spacing } from "./spacing";
import { typography } from "./typography";

export function useTheme() {
  const systemScheme = useColorScheme();
  const themeMode = useAppPreferencesStore((state) => state.themeMode);
  const resolvedMode = themeMode === "system" ? (systemScheme ?? "light") : themeMode;
  const colors = resolvedMode === "dark" ? darkColors : lightColors;

  return {
    colors,
    spacing,
    radii,
    typography,
    mode: resolvedMode
  };
}

import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { ThemeMode } from "@/types";

type AppPreferencesState = {
  themeMode: ThemeMode;
  hasSeenOnboarding: boolean;
  isMockLoggedIn: boolean;
  setThemeMode: (themeMode: ThemeMode) => void;
  setHasSeenOnboarding: (hasSeenOnboarding: boolean) => void;
  setMockLoggedIn: (isMockLoggedIn: boolean) => void;
};

export const useAppPreferencesStore = create<AppPreferencesState>()(
  persist(
    (set) => ({
      themeMode: "system",
      hasSeenOnboarding: false,
      isMockLoggedIn: true,
      setThemeMode: (themeMode) => set({ themeMode }),
      setHasSeenOnboarding: (hasSeenOnboarding) => set({ hasSeenOnboarding }),
      setMockLoggedIn: (isMockLoggedIn) => set({ isMockLoggedIn })
    }),
    {
      name: "mandarim-do-zero-preferences",
      storage: createJSONStorage(() => AsyncStorage)
    }
  )
);

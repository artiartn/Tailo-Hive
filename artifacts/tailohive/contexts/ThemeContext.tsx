import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

export type ThemeMode = "light" | "dark";

export interface ThemeColors {
  bg: string;
  card: string;
  cardAlt: string;
  text: string;
  subtext: string;
  border: string;
  input: string;
  accent: string;
  tabBar: string;
  header: string;
  chip: string;
  chipText: string;
}

const LIGHT: ThemeColors = {
  bg: "#F5F5F5",
  card: "#FFFFFF",
  cardAlt: "#F5F5F5",
  text: "#1A1A1A",
  subtext: "#757575",
  border: "#EEEEEE",
  input: "#F5F5F5",
  accent: "#FF7043",
  tabBar: "#FFFFFF",
  header: "#FFFFFF",
  chip: "#F5F5F5",
  chipText: "#263238",
};

const DARK: ThemeColors = {
  bg: "#0F0F0F",
  card: "#1C1C1E",
  cardAlt: "#2C2C2E",
  text: "#FFFFFF",
  subtext: "#9E9E9E",
  border: "#38383A",
  input: "#2C2C2E",
  accent: "#FF7043",
  tabBar: "#1C1C1E",
  header: "#1C1C1E",
  chip: "#2C2C2E",
  chipText: "#EEEEEE",
};

interface ThemeContextValue {
  mode: ThemeMode;
  isDark: boolean;
  colors: ThemeColors;
  setMode: (m: ThemeMode) => void;
  toggle: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  mode: "light",
  isDark: false,
  colors: LIGHT,
  setMode: () => {},
  toggle: () => {},
});

const STORAGE_KEY = "@tailohive_theme";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>("light");

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((v) => {
      if (v === "dark" || v === "light") setModeState(v);
    });
  }, []);

  const setMode = (m: ThemeMode) => {
    setModeState(m);
    AsyncStorage.setItem(STORAGE_KEY, m);
  };

  const toggle = () => setMode(mode === "light" ? "dark" : "light");

  return (
    <ThemeContext.Provider
      value={{ mode, isDark: mode === "dark", colors: mode === "dark" ? DARK : LIGHT, setMode, toggle }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);

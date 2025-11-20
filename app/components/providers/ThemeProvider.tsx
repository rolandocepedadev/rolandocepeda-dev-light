"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  Theme,
  defaultTheme,
  applyTheme,
  saveTheme,
  loadSavedTheme,
  getThemeByName,
  availableThemes,
} from "../../lib/theme";

interface ThemeContextType {
  currentTheme: Theme;
  setTheme: (themeName: string) => void;
  availableThemes: Theme[];
  isLoading: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  // Use lazy initialization to avoid setState in effect
  const [currentTheme, setCurrentTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return defaultTheme;
    const savedTheme = loadSavedTheme();
    return savedTheme ? getThemeByName(savedTheme) : defaultTheme;
  });
  const [isLoading] = useState(false);

  // Apply dark class immediately to prevent flash
  useEffect(() => {
    if (typeof window !== "undefined") {
      document.documentElement.classList.add("dark");
    }
  }, []);

  // Initialize theme on mount
  useEffect(() => {
    applyTheme(currentTheme);
  }, [currentTheme]);

  // Apply theme changes
  useEffect(() => {
    if (!isLoading) {
      applyTheme(currentTheme);
    }
  }, [currentTheme, isLoading]);

  const handleSetTheme = (themeName: string) => {
    const theme = getThemeByName(themeName);
    setCurrentTheme(theme);
    saveTheme(themeName);
  };

  const value: ThemeContextType = {
    currentTheme,
    setTheme: handleSetTheme,
    availableThemes,
    isLoading,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

// Theme toggle hook for easy light/dark switching
export function useThemeToggle() {
  const { currentTheme, setTheme } = useTheme();

  const toggleTheme = () => {
    const newTheme =
      currentTheme.name === "Vercel Dark" ? "Vercel Light" : "Vercel Dark";
    setTheme(newTheme);
  };

  return {
    isDark: currentTheme.name === "Vercel Dark",
    isLight: currentTheme.name === "Vercel Light",
    toggleTheme,
  };
}

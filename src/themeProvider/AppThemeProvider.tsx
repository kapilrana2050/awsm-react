"use client";

import themeConfig, { ThemeMode } from "@/config/themeConfig";
import { CssBaseline } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { createTheme, Theme } from "@mui/material/styles";
import { createContext, ReactNode, useContext, useMemo, useState } from "react";

export type AppThemeContexType = {
  mode: ThemeMode;
  toggleMode: () => void;
  updateTheme: (mode: ThemeMode) => void;
  muiTheme: Theme;
};
const AppThemeContex = createContext<AppThemeContexType | undefined>(undefined);

export const AppThemeProvider = ({ children }: { children: ReactNode }) => {
  const [mode, setMode] = useState<ThemeMode>("light");

  const muiTheme: Theme = useMemo(() => createTheme(themeConfig(mode)), [mode]);

  const toggleMode = () => {
    setMode((preMode) => {
      const newMode = preMode == "light" ? "dark" : "light";
      return newMode;
    });
  };

  const updateTheme = (newMode: ThemeMode) => {
    setMode(newMode);
  };

  return (
    <AppThemeContex.Provider
      value={{ mode, muiTheme, toggleMode, updateTheme }}
    >
      <ThemeProvider theme={muiTheme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </AppThemeContex.Provider>
  );
};

export const useAppTheme = () => {
  const context = useContext(AppThemeContex);
  if (context === undefined) {
    throw new Error("context is not available inside the system");
  }
  return context;
};

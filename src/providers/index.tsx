import { DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { ReactNode } from "react";
import { ThemeProvider as AppThemeProvider } from "./ThemeProvider";

export const unstable_settings = {
  anchor: "(tabs)",
};

interface Props {
  children: ReactNode;
}
export default function Providers({ children }: Props) {
  return (
    <ThemeProvider value={DefaultTheme}>
      <AppThemeProvider>{children}</AppThemeProvider>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

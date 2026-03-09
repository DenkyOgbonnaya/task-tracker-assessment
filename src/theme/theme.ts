import { lightColors, darkColors, ThemeColors } from './colors';
import { spacing, Spacing } from './spacing';
import { typography, Typography } from './typography';
import { radius, Radius } from './radius';
import { lightShadows, darkShadows, ThemeShadows } from './shadows';

export interface Theme {
  colors: ThemeColors;
  spacing: Spacing;
  typography: Typography;
  radius: Radius;
  shadows: ThemeShadows;
  isDark: boolean;
}

export const LightTheme: Theme = {
  colors: lightColors,
  spacing,
  typography,
  radius,
  shadows: lightShadows,
  isDark: false,
};

export const DarkTheme: Theme = {
  colors: darkColors,
  spacing,
  typography,
  radius,
  shadows: darkShadows,
  isDark: true,
};

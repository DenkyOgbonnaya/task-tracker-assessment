export const palette = {
  white: '#FFFFFF',
  black: '#000000',
  grey50: '#F9FAFB',
  grey100: '#F3F4F6',
  grey200: '#E5E7EB',
  grey300: '#D1D5DB',
  grey400: '#9CA3AF',
  grey500: '#6B7280',
  grey600: '#4B5563',
  grey700: '#374151',
  grey800: '#1F2937',
  grey900: '#111827',
  primary: '#3B82F6',
  primaryDark: '#2563EB',
  success: '#10B981',
  danger: '#EF4444',
  warning: '#F59E0B',
};

export const lightColors = {
  background: palette.white,
  surface: palette.grey50,
  textPrimary: palette.grey900,
  textSecondary: palette.grey500,
  border: palette.grey200,
  primary: palette.primary,
  success: palette.success,
  danger: palette.danger,
  itemCard: palette.white,
};

export const darkColors = {
  background: palette.black,
  surface: palette.grey900,
  textPrimary: palette.grey50,
  textSecondary: palette.grey400,
  border: palette.grey800,
  primary: palette.primary,
  success: palette.success,
  danger: palette.danger,
  itemCard: palette.grey900,
};

export type ThemeColors = typeof lightColors;

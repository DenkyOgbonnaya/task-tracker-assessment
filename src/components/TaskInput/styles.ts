import { StyleSheet } from 'react-native';
import { Theme } from '../../theme/theme';

export const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      padding: theme.spacing.md,
      backgroundColor: theme.colors.background,
    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
    },
    input: {
      flex: 1,
      height: 48,
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: theme.radius.md,
      paddingHorizontal: theme.spacing.md,
      backgroundColor: theme.colors.surface,
      color: theme.colors.textPrimary,
      fontSize: theme.typography.fontSizes.md,
    },
    inputError: {
      borderColor: theme.colors.danger,
    },
    button: {
      height: 48,
      paddingHorizontal: theme.spacing.lg,
      backgroundColor: theme.colors.primary,
      borderRadius: theme.radius.md,
      justifyContent: 'center',
      alignItems: 'center',
    },
    buttonDisabled: {
      backgroundColor: theme.colors.textSecondary,
      opacity: 0.5,
    },
    buttonText: {
      color: '#FFFFFF',
      fontSize: theme.typography.fontSizes.md,
      fontWeight: theme.typography.fontWeights.semibold,
    },
    errorText: {
      color: theme.colors.danger,
      fontSize: theme.typography.fontSizes.sm,
      marginTop: theme.spacing.xs,
    },
  });

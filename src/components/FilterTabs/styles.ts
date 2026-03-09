import { StyleSheet } from 'react-native';
import { Theme } from '../../theme/theme';

export const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      backgroundColor: theme.colors.surface,
      padding: theme.spacing.xs,
      margin: theme.spacing.md,
      borderRadius: theme.radius.md,
      borderColor: theme.colors.border,
      borderWidth: 1,
    },
    tab: {
      flex: 1,
      paddingVertical: theme.spacing.sm,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: theme.radius.sm,
    },
    activeTab: {
      backgroundColor: theme.colors.background,
      ...theme.shadows.sm,
    },
    tabText: {
      fontSize: theme.typography.fontSizes.sm,
      color: theme.colors.textSecondary,
      fontWeight: theme.typography.fontWeights.medium,
    },
    activeTabText: {
      color: theme.colors.primary,
      fontWeight: theme.typography.fontWeights.bold,
    },
  });

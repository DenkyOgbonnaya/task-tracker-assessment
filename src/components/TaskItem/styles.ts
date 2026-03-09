import { StyleSheet } from 'react-native';
import { Theme } from '../../theme/theme';

export const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: theme.spacing.md,
      paddingHorizontal: theme.spacing.md,
      backgroundColor: theme.colors.itemCard,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
    },
    checkbox: {
      width: 24,
      height: 24,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: theme.colors.primary,
      marginRight: theme.spacing.md,
      justifyContent: 'center',
      alignItems: 'center',
    },
    checkboxCompleted: {
      backgroundColor: theme.colors.primary,
    },
    innerCheckbox: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: '#FFFFFF',
    },
    content: {
      flex: 1,
    },
    title: {
      fontSize: theme.typography.fontSizes.md,
      color: theme.colors.textPrimary,
      fontWeight: theme.typography.fontWeights.medium,
    },
    titleCompleted: {
      textDecorationLine: 'line-through',
      color: theme.colors.textSecondary,
    },
    createdAt: {
      fontSize: theme.typography.fontSizes.xs,
      color: theme.colors.textSecondary,
      marginTop: 2,
    },
    deleteButton: {
      padding: theme.spacing.sm,
    },
    deleteText: {
      color: theme.colors.danger,
      fontSize: theme.typography.fontSizes.sm,
      fontWeight: theme.typography.fontWeights.medium,
    },
  });

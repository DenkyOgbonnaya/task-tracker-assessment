import { useTheme } from "@/src/hooks/useTheme";
import { StatusBar } from "expo-status-bar";
import React from "react";
import {
  ActivityIndicator,
  FlatList,
  Platform,
  StatusBar as RNStatusBar,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { FilterTabs } from "../components/FilterTabs/FilterTabs";
import { TaskInput } from "../components/TaskInput/TaskInput";
import { TaskItem } from "../components/TaskItem/TaskItem";
import { useTasks } from "../hooks/useTasks";
import { Theme } from "../theme/theme";

export default function Home() {
  const { theme, toggleTheme, isDark } = useTheme();
  const styles = createStyles(theme);
  const {
    tasks,
    isLoading,
    filter,
    setFilter,
    addTask,
    toggleTask,
    deleteTask,
    clearCompleted,
    error,
    setError,
    stats,
  } = useTasks();

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={styles.loadingText}>Loading tasks...</Text>
      </View>
    );
  }

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No tasks yet. Add your first task.</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style={isDark ? "light" : "dark"} />
      <View style={styles.header}>
        <Text style={styles.title}>Task Tracker</Text>
        <TouchableOpacity style={styles.themeToggle} onPress={toggleTheme}>
          <Text style={styles.themeToggleText}>
            {isDark ? "☀️ Light" : "🌙 Dark"}
          </Text>
        </TouchableOpacity>
      </View>

      <TaskInput
        onAddTask={addTask}
        validationError={error}
        onClearError={() => setError(null)}
      />

      <FilterTabs currentFilter={filter} onFilterChange={setFilter} />

      <FlatList
        data={tasks}
        renderItem={({ item }) => (
          <TaskItem task={item} onToggle={toggleTask} onDelete={deleteTask} />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={renderEmptyState}
        style={styles.list}
      />

      <View style={styles.footer}>
        <Text style={styles.statsText}>{stats.active} items left</Text>
        {stats.completed > 0 && (
          <TouchableOpacity style={styles.clearButton} onPress={clearCompleted}>
            <Text style={styles.clearButtonText}>Clear Completed</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

export const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
      paddingTop: Platform.OS === "android" ? RNStatusBar.currentHeight : 0,
    },
    header: {
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.lg,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
      backgroundColor: theme.colors.background,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    title: {
      fontSize: theme.typography.fontSizes.xxxl,
      fontWeight: theme.typography.fontWeights.bold,
      color: theme.colors.textPrimary,
    },
    themeToggle: {
      padding: theme.spacing.sm,
      borderRadius: theme.radius.sm,
      backgroundColor: theme.colors.surface,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    themeToggleText: {
      fontSize: theme.typography.fontSizes.sm,
      color: theme.colors.textPrimary,
    },
    list: {
      flex: 1,
    },
    listContent: {
      paddingBottom: theme.spacing.xxl,
    },
    emptyContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: theme.spacing.xxl,
      marginTop: theme.spacing.xxl,
    },
    emptyText: {
      fontSize: theme.typography.fontSizes.lg,
      color: theme.colors.textSecondary,
      textAlign: "center",
      marginBottom: theme.spacing.sm,
    },
    footer: {
      padding: theme.spacing.md,
      borderTopWidth: 1,
      borderTopColor: theme.colors.border,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      backgroundColor: theme.colors.surface,
    },
    statsText: {
      fontSize: theme.typography.fontSizes.sm,
      color: theme.colors.textSecondary,
    },
    clearButton: {
      padding: theme.spacing.xs,
    },
    clearButtonText: {
      fontSize: theme.typography.fontSizes.sm,
      color: theme.colors.primary,
      fontWeight: theme.typography.fontWeights.medium,
    },
    loadingContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: theme.colors.background,
    },
    loadingText: {
      fontSize: theme.typography.fontSizes.md,
      color: theme.colors.textSecondary,
    },
  });

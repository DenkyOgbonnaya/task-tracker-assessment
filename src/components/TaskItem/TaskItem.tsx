import { useTheme } from "@/src/hooks/useTheme";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { Task } from "../../types/task";
import { createStyles } from "./styles";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TaskItem: React.FC<TaskItemProps> = React.memo(
  ({ task, onToggle, onDelete }) => {
    const { theme } = useTheme();
    const styles = createStyles(theme);

    const formattedDate = new Date(task.createdAt).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    return (
      <View style={styles.container}>
        <TouchableOpacity
          style={[
            styles.checkbox,
            task.completed ? styles.checkboxCompleted : null,
          ]}
          onPress={() => onToggle(task.id)}
          activeOpacity={0.7}
        >
          {task.completed && <View style={styles.innerCheckbox} />}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.content}
          onPress={() => onToggle(task.id)}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.title,
              task.completed ? styles.titleCompleted : null,
            ]}
          >
            {task.title}
          </Text>
          <Text style={styles.createdAt}>{formattedDate}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => onDelete(task.id)}
        >
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
      </View>
    );
  },
);

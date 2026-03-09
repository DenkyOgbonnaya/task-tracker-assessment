import { useTheme } from "@/src/hooks/useTheme";
import React, { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { createStyles } from "./styles";

interface TaskInputProps {
  onAddTask: (title: string) => Promise<boolean>;
  validationError: string | null;
  onClearError: () => void;
}

export const TaskInput: React.FC<TaskInputProps> = ({
  onAddTask,
  validationError,
  onClearError,
}) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const [title, setTitle] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAdd = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    const success = await onAddTask(title);
    if (success) {
      setTitle("");
    }
    setIsSubmitting(false);
  };

  const handleChangeText = (text: string) => {
    setTitle(text);
    if (validationError) {
      onClearError();
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          style={[styles.input, validationError ? styles.inputError : null]}
          placeholder="What needs to be done?"
          placeholderTextColor={theme.colors.textSecondary}
          value={title}
          onChangeText={handleChangeText}
          onSubmitEditing={handleAdd}
          returnKeyType="done"
        />
        <TouchableOpacity
          style={[styles.button, !title.trim() && styles.buttonDisabled]}
          onPress={handleAdd}
          disabled={!title.trim() || isSubmitting}
        >
          <Text style={styles.buttonText}>Add</Text>
        </TouchableOpacity>
      </View>
      {validationError ? (
        <Text style={styles.errorText}>{validationError}</Text>
      ) : null}
    </View>
  );
};

import AsyncStorage from "@react-native-async-storage/async-storage";
import { STORAGE_KEYS } from "../constants/storageKeys";
import { Task } from "../types/task";

export const storageService = {
  async loadTasks(): Promise<Task[]> {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.TASKS);
      if (jsonValue != null) {
        const tasks = JSON.parse(jsonValue);
        if (Array.isArray(tasks)) {
          return tasks;
        }
      }
      return [];
    } catch (error) {
      console.error("Failed to load tasks", error);
      return [];
    }
  },

  async saveTasks(tasks: Task[]): Promise<void> {
    try {
      const jsonValue = JSON.stringify(tasks);
      await AsyncStorage.setItem(STORAGE_KEYS.TASKS, jsonValue);
    } catch (error) {
      console.error("Failed to save tasks", error);
    }
  },

  async clearTasks(): Promise<void> {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.TASKS);
    } catch (error) {
      console.error("Failed to clear tasks", error);
    }
  },
};

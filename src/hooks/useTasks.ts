import { useCallback, useEffect, useMemo, useState } from "react";
import { storageService } from "../services/storageService";
import { FilterType, Task } from "../types/task";
import { generateUUID } from "../utils/uuid";

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState<FilterType>("All");
  const [error, setError] = useState<string | null>(null);

  // Load tasks on mount
  useEffect(() => {
    const loadInitialTasks = async () => {
      setIsLoading(true);
      const loadedTasks = await storageService.loadTasks();
      setTasks(loadedTasks);
      setIsLoading(false);
    };
    loadInitialTasks();
  }, []);

  // Save tasks whenever they change
  const saveTasksToStorage = useCallback(async (newTasks: Task[]) => {
    await storageService.saveTasks(newTasks);
  }, []);

  const addTask = useCallback(
    async (title: string) => {
      const trimmedTitle = title.trim();
      if (!trimmedTitle) {
        setError("Task title cannot be empty");
        return false;
      }

      const newTask: Task = {
        id: generateUUID(),
        title: trimmedTitle,
        completed: false,
        createdAt: Date.now(),
      };

      const newTasks = [newTask, ...tasks];
      setTasks(newTasks);
      await saveTasksToStorage(newTasks);
      setError(null);
      return true;
    },
    [tasks, saveTasksToStorage],
  );

  const toggleTask = useCallback(
    async (id: string) => {
      const newTasks = tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      );
      setTasks(newTasks);
      await saveTasksToStorage(newTasks);
    },
    [tasks, saveTasksToStorage],
  );

  const deleteTask = useCallback(
    async (id: string) => {
      const newTasks = tasks.filter((task) => task.id !== id);
      setTasks(newTasks);
      await saveTasksToStorage(newTasks);
    },
    [tasks, saveTasksToStorage],
  );

  const clearCompleted = useCallback(async () => {
    const newTasks = tasks.filter((task) => !task.completed);
    setTasks(newTasks);
    await saveTasksToStorage(newTasks);
  }, [tasks, saveTasksToStorage]);

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case "Active":
        return tasks.filter((task) => !task.completed);
      case "Completed":
        return tasks.filter((task) => task.completed);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const active = tasks.filter((t) => !t.completed).length;
    const completed = total - active;
    return { total, active, completed };
  }, [tasks]);

  return {
    tasks: filteredTasks,
    allTasks: tasks,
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
  };
};

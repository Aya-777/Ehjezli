import { useEffect, useState } from 'react';
import { fetchTasks } from '../api/tasksApi';
import type { Task } from '../types/tasks.types';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchTasks()
      .then(setTasks)
      .finally(() => setIsLoading(false));
  }, []);

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return { tasks, isLoading, toggleTask };
}
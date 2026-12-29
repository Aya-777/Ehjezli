import type { Task } from '../types/tasks.types';

export async function fetchTasks(): Promise<Task[]> {
  // Replace with a real fetch/axios call later
  return [
    { id: '1', title: 'Set up Vite project', completed: true },
    { id: '2', title: 'Organize feature folders', completed: false },
  ];
}
import { TaskList } from '../features/tasks/components/taskList';
import { useTasks } from '../features/tasks/hooks/useTasks';

export function TasksPage() {
  const { tasks, isLoading, toggleTask } = useTasks();

  if (isLoading) return <p>Loading tasks...</p>;

  return (
    <main>
      <h1>Tasks</h1>
      <TaskList tasks={tasks} onToggle={toggleTask} />
    </main>
  );
}
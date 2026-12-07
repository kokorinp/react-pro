import { useCallback, useMemo, useState } from 'react';
import type { Task } from 'entities/task';

export type Filter = 'all' | 'completed' | 'incomplete';

const initialTasks: Task[] = [
  { id: '1', title: 'Купить продукты', completed: false },
  { id: '2', title: 'Записаться к врачу', completed: true },
  { id: '3', title: 'Починить полку', completed: false },
  { id: '4', title: 'Оплатить интернет', completed: true },
  { id: '5', title: 'Полить цветы', completed: true },
];

interface UseTasksResult {
  tasks: Task[];
  filter: Filter;
  setFilter: (f: Filter) => void;
  removeTask: (id: string) => void;
}

export const useTasks = (): UseTasksResult => {
  const [allTasks, setAllTasks] = useState(initialTasks);
  const [filter, setFilter] = useState<Filter>('all');

  const tasks = useMemo(() => {
    return allTasks.filter((task) => {
      if (filter === 'completed') {
        return task.completed;
      }
      if (filter === 'incomplete') {
        return !task.completed;
      }
      return true;
    });
  }, [allTasks, filter]);

  const removeTask = useCallback((id: string) => {
    setAllTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  return { tasks, filter, setFilter, removeTask };
};

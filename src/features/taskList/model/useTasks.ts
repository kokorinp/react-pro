import { useCallback, useEffect, useMemo, useState } from 'react';
import { useGetTasksQuery, type Task } from 'entities/task';

export type Filter = 'all' | 'completed' | 'incomplete';

interface UseTasksResult {
  tasks: Task[];
  filter: Filter;
  setFilter: (f: Filter) => void;
  removeTask: (id: number) => void;
}

export const useTasks = (): UseTasksResult => {
  const [allTasks, setAllTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<Filter>('all');

  const { data } = useGetTasksQuery();

  useEffect(() => {
    if (data) {
      setAllTasks((local) => (local.length === 0 ? data : local));
    }
  }, [data]);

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

  const removeTask = useCallback((id: number) => {
    setAllTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  return { tasks, filter, setFilter, removeTask };
};

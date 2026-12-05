import { TaskCard } from 'entities/task';
import { FilterButton } from 'shared/ui/FilterButton';
import { useTasks, type Filter } from '../model/useTasks';
import styles from './TaskList.module.css';

const filterOptions: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Все' },
  { value: 'completed', label: 'Выполненные' },
  { value: 'incomplete', label: 'Невыполненные' },
];

export const TaskList = () => {
  const { tasks, filter, setFilter, removeTask } = useTasks();

  return (
    <div className={styles['task-list']}>
      <div className={styles['task-list__filters']}>
        {filterOptions.map(({ value, label }) => (
          <FilterButton key={value} active={filter === value} onClick={() => setFilter(value)}>
            {label}
          </FilterButton>
        ))}
      </div>
      {tasks.length === 0 ? (
        <span className={styles['task-list__empty']}>Нет задач</span>
      ) : (
        <div className={styles['task-list__items']}>
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} onDelete={() => removeTask(task.id)} />
          ))}
        </div>
      )}
    </div>
  );
};

import classNames from 'classnames';
import { TaskCard } from 'entities/task';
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
          <button
            key={value}
            type="button"
            aria-pressed={filter === value}
            className={classNames(styles['task-list__filter'], filter === value && styles['task-list__filter--active'])}
            onClick={() => setFilter(value)}
          >
            {label}
          </button>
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

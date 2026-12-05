import classNames from 'classnames';
import type { Task } from '../model/types';
import styles from './TaskCard.module.css';

interface TaskCardProps {
  task: Task;
  onDelete?: () => void;
}

export const TaskCard = ({ task, onDelete }: TaskCardProps) => {
  const { title, completed } = task;

  return (
    <div className={styles['task-card']}>
      <span
        className={classNames(
          styles['task-card__marker'],
          completed ? styles['task-card__marker--done'] : styles['task-card__marker--todo']
        )}
      />
      <span className={classNames(styles['task-card__title'], completed && styles['task-card__title--done'])}>{title}</span>
      <span
        className={classNames(
          styles['task-card__status'],
          completed ? styles['task-card__status--done'] : styles['task-card__status--todo']
        )}
      >
        {completed ? 'Выполнена' : 'Не выполнена'}
      </span>
      {onDelete && (
        <button type="button" className={styles['task-card__delete-button']} onClick={onDelete}>
          ×
        </button>
      )}
    </div>
  );
};

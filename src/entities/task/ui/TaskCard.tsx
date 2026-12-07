import { memo } from 'react';
import classNames from 'classnames';
import type { Task } from '../model/types';
import styles from './TaskCard.module.css';

interface TaskCardProps {
  task: Task;
  onRemove?: (id: string) => void;
}

const TaskCardBase = ({ task, onRemove }: TaskCardProps) => {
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
      {onRemove && (
        <button type="button" className={styles['task-card__delete-button']} onClick={() => onRemove(task.id)}>
          ×
        </button>
      )}
    </div>
  );
};

export const TaskCard = memo(TaskCardBase);

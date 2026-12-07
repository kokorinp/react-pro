import { TaskList } from 'features/taskList';
import styles from './TasksWidget.module.css';

export const TasksWidget = () => {
  return (
    <div className={styles['tasks-widget']}>
      <TaskList />
    </div>
  );
};

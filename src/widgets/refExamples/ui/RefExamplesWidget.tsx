import { ClickTimer, FocusTracker, PreviousInput } from 'features/refExamples';
import styles from './RefExamplesWidget.module.css';

export const RefExamplesWidget = () => {
  return (
    <div className={styles['ref-examples-widget']}>
      <ClickTimer />
      <PreviousInput />
      <FocusTracker />
    </div>
  );
};

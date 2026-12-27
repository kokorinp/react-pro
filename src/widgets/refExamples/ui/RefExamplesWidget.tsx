import { ClickTimer, DebouncedLogger, FocusTracker, PreviousInput, WebSocketLogger } from 'features/refExamples';
import styles from './RefExamplesWidget.module.css';

export const RefExamplesWidget = () => {
  return (
    <div className={styles['ref-examples-widget']}>
      <ClickTimer />
      <PreviousInput />
      <FocusTracker />
      <DebouncedLogger />
      <WebSocketLogger />
    </div>
  );
};

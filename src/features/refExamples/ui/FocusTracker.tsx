import { useRef, type FocusEvent } from 'react';
import styles from './FocusTracker.module.css';

export const FocusTracker = () => {
  const firstInputRef = useRef<HTMLInputElement>(null);
  const secondInputRef = useRef<HTMLInputElement>(null);
  const focusCountRef = useRef(0);

  const handleFocus = (event: FocusEvent<HTMLInputElement>) => {
    if (event.relatedTarget) {
      focusCountRef.current += 1;
      console.log(`Количество переходов фокуса: ${focusCountRef.current}`);
    }
  };

  const handleClick = () => {
    firstInputRef.current?.focus();
  };

  return (
    <div className={styles['focus-tracker']}>
      <input
        type="text"
        className={styles['focus-tracker__input']}
        placeholder="Первое поле"
        ref={firstInputRef}
        onFocus={handleFocus}
      />
      <input
        type="text"
        className={styles['focus-tracker__input']}
        placeholder="Второе поле"
        ref={secondInputRef}
        onFocus={handleFocus}
      />
      <button type="button" className={styles['focus-tracker__button']} onClick={handleClick}>
        Сфокусировать на первом
      </button>
    </div>
  );
};

import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import styles from './DebouncedLogger.module.css';

const DEBOUNCE_DELAY_MS = 1000;

export const DebouncedLogger = () => {
  const [value, setValue] = useState('');
  const timeoutIdRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutIdRef.current !== null) {
        clearTimeout(timeoutIdRef.current);
      }
    };
  }, []);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (timeoutIdRef.current !== null) {
      clearTimeout(timeoutIdRef.current);
    }

    const nextValue = event.target.value;

    setValue(nextValue);

    timeoutIdRef.current = setTimeout(() => {
      console.log(`Введённый текст: ${nextValue}`);
    }, DEBOUNCE_DELAY_MS);
  };

  return (
    <div className={styles['debounced-logger']}>
      <input
        type="text"
        className={styles['debounced-logger__input']}
        placeholder="DebouncedLogger в 1000 мс"
        value={value}
        onChange={handleChange}
      />
    </div>
  );
};

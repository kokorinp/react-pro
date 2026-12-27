import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import styles from './PreviousInput.module.css';

export const PreviousInput = () => {
  const [value, setValue] = useState('');
  const previousValueRef = useRef('');

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
  };

  useEffect(() => {
    previousValueRef.current = value;
  }, [value]);

  // const [value2, setValue2] = useState('');
  // const handleChange2 = (event: ChangeEvent<HTMLInputElement>) => {
  //   setValue2(event.target.value);
  // };

  return (
    <div className={styles['previous-input']}>
      <input type="text" className={styles['previous-input__input']} value={value} onChange={handleChange} />
      <p className={styles['previous-input__text']}>Предыдущее значение: {previousValueRef.current}</p>
      {/*<input type="text" className={styles['previous-input__input']} value={value2} onChange={handleChange2} />*/}
    </div>
  );
};

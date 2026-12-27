import { useRef } from 'react';
import styles from './ClickTimer.module.css';

interface ClickData {
  startTime: number | null;
  clickCount: number;
}

export const ClickTimer = () => {
  const clickDataRef = useRef<ClickData>({
    startTime: null,
    clickCount: 0,
  });

  const handleClick = () => {
    const clickData = clickDataRef.current;
    const now = Date.now();

    clickData.clickCount += 1;

    if (clickData.startTime === null) {
      clickData.startTime = now;
      console.log('Первый клик зарегистрирован');
      return;
    }

    console.log(`С первого клика прошло ${now - clickData.startTime} мс`, `Количество кликов: ${clickData.clickCount}`);
  };

  return (
    <button type="button" className={styles['click-timer']} onClick={handleClick}>
      Нажми меня
    </button>
  );
};

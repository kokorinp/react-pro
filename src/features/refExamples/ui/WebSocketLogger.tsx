import { useEffect, useRef } from 'react';
import styles from './WebSocketLogger.module.css';

const WEBSOCKET_URL = 'wss://echo.websocket.org/';
const TEST_MESSAGE = 'Привет, WebSocket!';

export const WebSocketLogger = () => {
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    socketRef.current = new WebSocket(WEBSOCKET_URL);

    socketRef.current.addEventListener('message', (event: MessageEvent<string>) => {
      console.log(`Входящее сообщение: ${event.data}`);
    });

    return () => {
      socketRef.current?.close();
    };
  }, []);

  const handleSendClick = () => {
    if (socketRef.current?.readyState !== WebSocket.OPEN) {
      console.warn('Сообщение не отправлено: соединение не открыто');
      return;
    }

    socketRef.current.send(TEST_MESSAGE);
    console.log(`Исходящее сообщение: ${TEST_MESSAGE}`);
  };

  return (
    <button type="button" className={styles['websocket-logger']} onClick={handleSendClick}>
      WebSocketLogger click
    </button>
  );
};

import { useEffect, useRef, useCallback } from 'react';

type WSMessage =
  | { type: 'SLOT_TAKEN'; staffId: string; serviceId: string; startTime: string; endTime?: string }
  | { type: 'BOOKING_CONFIRMED'; bookingId: string }
  | { type: 'STAFF_UNAVAILABLE'; staffId: string };

type MessageHandler = (message: WSMessage) => void;

export function useWebSocket(url: string, onMessage: MessageHandler) {
  const wsRef = useRef<WebSocket | null>(null);
  const onMessageRef = useRef(onMessage);
  onMessageRef.current = onMessage;

  const handler = useCallback((event: MessageEvent) => {
    try {
      const data = JSON.parse(event.data) as WSMessage;
      onMessageRef.current(data);
    } catch {
      // ignore non-JSON
    }
  }, []);

  useEffect(() => {
    if (!url) return;

    const ws = new WebSocket(url);
    wsRef.current = ws;
    ws.addEventListener('message', handler);

    return () => {
      ws.removeEventListener('message', handler);
      ws.close();
      wsRef.current = null;
    };
  }, [url, handler]);
}

import { useState, useEffect, useRef, useCallback } from "react";

export interface WSMessage {
  type: string;
  data?: Record<string, unknown>;
  id?: string;
}

export type ConnectionStatus = "connecting" | "connected" | "disconnected";

interface UseWebSocketOptions {
  url: string;
  autoReconnect?: boolean;
  reconnectInterval?: number;
  maxReconnectAttempts?: number;
}

export function useWebSocket({
  url,
  autoReconnect = true,
  reconnectInterval = 3000,
  maxReconnectAttempts = 10,
}: UseWebSocketOptions) {
  const [status, setStatus] = useState<ConnectionStatus>("disconnected");
  const [lastMessage, setLastMessage] = useState<WSMessage | null>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectAttemptsRef = useRef(0);
  const reconnectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const connect = useCallback(() => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      return;
    }

    setStatus("connecting");

    try {
      const ws = new WebSocket(url);
      wsRef.current = ws;

      ws.addEventListener("open", () => {
        setStatus("connected");
        reconnectAttemptsRef.current = 0;
      });

      ws.addEventListener("message", (event) => {
        try {
          const parsed: WSMessage = JSON.parse(event.data);
          setLastMessage(parsed);
        } catch {
          // Non-JSON message, wrap it
          setLastMessage({ type: "raw", data: { text: event.data } });
        }
      });

      ws.addEventListener("error", () => {
        setStatus("disconnected");
      });

      ws.addEventListener("close", () => {
        setStatus("disconnected");
        wsRef.current = null;

        if (autoReconnect && reconnectAttemptsRef.current < maxReconnectAttempts) {
          reconnectAttemptsRef.current += 1;
          const delay = Math.min(
            reconnectInterval * Math.pow(1.5, reconnectAttemptsRef.current - 1),
            30000,
          );
          reconnectTimerRef.current = setTimeout(connect, delay);
        }
      });
    } catch {
      setStatus("disconnected");
    }
  }, [url, autoReconnect, reconnectInterval, maxReconnectAttempts]);

  const disconnect = useCallback(() => {
    if (reconnectTimerRef.current) {
      clearTimeout(reconnectTimerRef.current);
      reconnectTimerRef.current = null;
    }
    reconnectAttemptsRef.current = maxReconnectAttempts; // Prevent auto-reconnect
    wsRef.current?.close();
    wsRef.current = null;
    setStatus("disconnected");
  }, [maxReconnectAttempts]);

  const send = useCallback((message: WSMessage) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(message));
      return true;
    }
    return false;
  }, []);

  const sendChat = useCallback(
    (text: string, context?: string) => {
      const id = crypto.randomUUID().slice(0, 8);
      return send({ type: "chat", id, data: { message: text, context } });
    },
    [send],
  );

  useEffect(() => {
    connect();
    return () => {
      reconnectAttemptsRef.current = maxReconnectAttempts;
      if (reconnectTimerRef.current) {
        clearTimeout(reconnectTimerRef.current);
      }
      wsRef.current?.close();
    };
  }, [connect, maxReconnectAttempts]);

  return { status, lastMessage, send, sendChat, connect, disconnect };
}

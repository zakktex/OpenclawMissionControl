"use client";

import { useEffect, useRef } from "react";
import { useGatewayStore } from "@/stores/gateway-store";

const GATEWAY_URL =
  process.env.NEXT_PUBLIC_GATEWAY_URL ?? "ws://127.0.0.1:18789";
const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

export function useGatewayConnection() {
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const attemptRef = useRef(0);

  const { setConnectionStatus, setGateway, setAgents, setChannels } =
    useGatewayStore();

  useEffect(() => {
    if (isDemoMode) return;

    function connect() {
      setConnectionStatus("connecting");

      const ws = new WebSocket(GATEWAY_URL);
      wsRef.current = ws;

      ws.onopen = () => {
        setConnectionStatus("connected");
        attemptRef.current = 0;
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data.type === "gateway_info") setGateway(data.payload);
          if (data.type === "agents") setAgents(data.payload);
          if (data.type === "channels") setChannels(data.payload);
        } catch {
          // ignore malformed messages
        }
      };

      ws.onclose = () => {
        setConnectionStatus("disconnected");
        scheduleReconnect();
      };

      ws.onerror = () => {
        setConnectionStatus("error");
        ws.close();
      };
    }

    function scheduleReconnect() {
      const delay = Math.min(1000 * 2 ** attemptRef.current, 30000);
      attemptRef.current++;
      reconnectTimeoutRef.current = setTimeout(connect, delay);
    }

    connect();

    return () => {
      wsRef.current?.close();
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
    };
  }, [setConnectionStatus, setGateway, setAgents, setChannels]);
}

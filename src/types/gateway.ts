export type ConnectionStatus =
  | "connecting"
  | "connected"
  | "disconnected"
  | "error";

export interface GatewayInfo {
  version: string;
  uptime: string;
  os: string;
  hostname: string;
  security: "active" | "inactive";
}

export interface Agent {
  name: string;
  status: "online" | "offline" | "busy";
  model: string;
  soulSummary: string;
  lastActivity: string;
  sessionCount: number;
  source: "custom" | "github";
}

export interface Channel {
  name: string;
  type: "telegram" | "discord" | "slack";
  status: "connected" | "disconnected";
  messageCount: number;
  botName?: string;
}

export interface GatewayState {
  connectionStatus: ConnectionStatus;
  gateway: GatewayInfo | null;
  agents: Agent[];
  channels: Channel[];
  activeSessions: number;
  queuedTasks: number;
  memoryHealth: "healthy" | "warning" | "critical";
}

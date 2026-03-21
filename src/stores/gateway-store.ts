import { create } from "zustand";
import type {
  GatewayState,
  ConnectionStatus,
  GatewayInfo,
  Agent,
  Channel,
} from "@/types/gateway";
import { mockGateway, mockAgents, mockChannels } from "@/lib/mock-data";

const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

interface GatewayStore extends GatewayState {
  setConnectionStatus: (status: ConnectionStatus) => void;
  setGateway: (info: GatewayInfo) => void;
  setAgents: (agents: Agent[]) => void;
  setChannels: (channels: Channel[]) => void;
  initDemo: () => void;
}

export const useGatewayStore = create<GatewayStore>((set) => ({
  connectionStatus: isDemoMode ? "connected" : "disconnected",
  gateway: isDemoMode ? mockGateway : null,
  agents: isDemoMode ? mockAgents : [],
  channels: isDemoMode ? mockChannels : [],
  activeSessions: isDemoMode ? 1 : 0,
  queuedTasks: 0,
  memoryHealth: "healthy",

  setConnectionStatus: (status) => set({ connectionStatus: status }),
  setGateway: (info) => set({ gateway: info }),
  setAgents: (agents) => set({ agents }),
  setChannels: (channels) => set({ channels }),
  initDemo: () =>
    set({
      connectionStatus: "connected",
      gateway: mockGateway,
      agents: mockAgents,
      channels: mockChannels,
      activeSessions: 1,
      queuedTasks: 0,
      memoryHealth: "healthy",
    }),
}));

import { create } from "zustand";
import type {
  ClientProfile,
  TimelineEvent,
  ClientDocument,
} from "@/types/clients";
import {
  mockClients,
  mockTimeline,
  mockDocuments,
} from "@/lib/mock-clients-data";

const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

interface ClientsStore {
  clients: ClientProfile[];
  timeline: TimelineEvent[];
  documents: ClientDocument[];
  selectedClientId: string | null;

  selectClient: (id: string | null) => void;
  addTimelineEvent: (event: Omit<TimelineEvent, "id" | "timestamp">) => void;

  getClientTimeline: (clientId: string) => TimelineEvent[];
  getClientDocuments: (clientId: string) => ClientDocument[];
}

let nextId = 200;

export const useClientsStore = create<ClientsStore>((set, get) => ({
  clients: isDemoMode ? mockClients : [],
  timeline: isDemoMode ? mockTimeline : [],
  documents: isDemoMode ? mockDocuments : [],
  selectedClientId: null,

  selectClient: (id) => set({ selectedClientId: id }),

  addTimelineEvent: (eventData) =>
    set((s) => ({
      timeline: [
        {
          ...eventData,
          id: `tl${nextId++}`,
          timestamp: new Date().toISOString(),
        },
        ...s.timeline,
      ],
    })),

  getClientTimeline: (clientId) =>
    get()
      .timeline.filter((e) => e.clientId === clientId)
      .sort(
        (a, b) =>
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
      ),

  getClientDocuments: (clientId) =>
    get().documents.filter((d) => d.clientId === clientId),
}));

import type { GatewayInfo, Agent, Channel } from "@/types/gateway";

export const mockGateway: GatewayInfo = {
  version: "2026.3.13",
  uptime: "4d 12h 37m",
  os: "macOS Sequoia 15.7.4",
  hostname: "MacBook-Air",
  security: "active",
};

export const mockAgents: Agent[] = [
  {
    name: "Jarvis",
    status: "online",
    model: "Claude Sonnet 4.6",
    soulSummary:
      "Personal assistant. Quick Telegram tasks, daily questions, general help.",
    lastActivity: "2 minutes ago",
    sessionCount: 47,
    source: "custom",
  },
  {
    name: "Research Agent",
    status: "online",
    model: "Claude Sonnet 4.6",
    soulSummary:
      "Intelligence gathering. Web search, prospect research, competitive analysis.",
    lastActivity: "15 minutes ago",
    sessionCount: 12,
    source: "custom",
  },
  {
    name: "Client Manager",
    status: "offline",
    model: "Claude Sonnet 4.6",
    soulSummary:
      "CRM agent. Maintains client memory, processes documents, updates records.",
    lastActivity: "3 hours ago",
    sessionCount: 8,
    source: "custom",
  },
  {
    name: "Outreach Agent",
    status: "offline",
    model: "Claude Haiku 4.5",
    soulSummary:
      "Email & comms. Drafts emails, follow-ups, proposals from client context.",
    lastActivity: "1 day ago",
    sessionCount: 5,
    source: "github",
  },
  {
    name: "Task Runner",
    status: "online",
    model: "Claude Haiku 4.5",
    soulSummary:
      "Automation & DevOps. Scheduled jobs, system maintenance, builds.",
    lastActivity: "8 minutes ago",
    sessionCount: 31,
    source: "custom",
  },
];

export const mockChannels: Channel[] = [
  {
    name: "Telegram",
    type: "telegram",
    status: "connected",
    messageCount: 142,
    botName: "@zakkdawack_bot",
  },
];

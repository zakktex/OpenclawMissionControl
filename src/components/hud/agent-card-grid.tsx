"use client";

import { useGatewayStore } from "@/stores/gateway-store";
import { GlassPanel } from "@/components/ui/glass-panel";
import { GlowText } from "@/components/ui/glow-text";
import { AgentCard } from "./agent-card";
import { Bot } from "lucide-react";

export function AgentCardGrid() {
  const agents = useGatewayStore((s) => s.agents);
  const onlineCount = agents.filter((a) => a.status === "online").length;

  return (
    <GlassPanel>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Bot className="h-4 w-4 text-[var(--accent-cyan)]" />
          <GlowText
            color="cyan"
            className="text-xs font-semibold uppercase tracking-wider"
          >
            Agents
          </GlowText>
        </div>
        <span className="text-xs font-mono text-muted-foreground">
          {onlineCount}/{agents.length} online
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {agents.map((agent) => (
          <AgentCard key={agent.name} agent={agent} />
        ))}
      </div>
    </GlassPanel>
  );
}

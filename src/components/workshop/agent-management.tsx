"use client";

import { GlassPanel } from "@/components/ui/glass-panel";
import { Badge } from "@/components/ui/badge";
import { useGatewayStore } from "@/stores/gateway-store";
import { AgentDetailCard } from "./agent-detail-card";
import { Bot } from "lucide-react";

export function AgentManagement() {
  const agents = useGatewayStore((s) => s.agents);
  const onlineCount = agents.filter((a) => a.status !== "offline").length;

  return (
    <GlassPanel>
      <div className="flex items-center gap-2 mb-4">
        <Bot className="h-4 w-4 text-[var(--accent-cyan)]" />
        <h3 className="text-sm font-semibold text-foreground">Agents</h3>
        <Badge variant="secondary" className="text-[10px]">
          {onlineCount}/{agents.length} online
        </Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
        {agents.map((agent) => (
          <AgentDetailCard key={agent.name} agent={agent} />
        ))}
      </div>
    </GlassPanel>
  );
}

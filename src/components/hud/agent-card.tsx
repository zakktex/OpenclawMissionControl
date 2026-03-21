"use client";

import type { Agent } from "@/types/gateway";
import { GlassCard } from "@/components/ui/glass-card";
import { StatusIndicator } from "@/components/ui/status-indicator";
import { Badge } from "@/components/ui/badge";
import { Bot, Github } from "lucide-react";

interface AgentCardProps {
  agent: Agent;
}

export function AgentCard({ agent }: AgentCardProps) {
  const statusMap = {
    online: "online",
    offline: "offline",
    busy: "warning",
  } as const;

  return (
    <GlassCard>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <Bot className="h-4 w-4 text-[var(--accent-cyan)]" />
          <h3 className="font-medium text-sm">{agent.name}</h3>
        </div>
        <StatusIndicator status={statusMap[agent.status]} size="sm" />
      </div>

      <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
        {agent.soulSummary}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Badge
            variant="secondary"
            className="text-[10px] font-mono px-1.5 py-0"
          >
            {agent.model}
          </Badge>
          {agent.source === "github" && (
            <Github className="h-3 w-3 text-muted-foreground" />
          )}
        </div>
        <span className="text-[10px] text-muted-foreground font-mono">
          {agent.lastActivity}
        </span>
      </div>
    </GlassCard>
  );
}

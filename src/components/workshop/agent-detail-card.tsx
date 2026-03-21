"use client";

import { GlassCard } from "@/components/ui/glass-card";
import { StatusIndicator } from "@/components/ui/status-indicator";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Agent } from "@/types/gateway";
import { useWorkshopStore } from "@/stores/workshop-store";
import { Play, Square } from "lucide-react";

interface AgentDetailCardProps {
  agent: Agent;
}

export function AgentDetailCard({ agent }: AgentDetailCardProps) {
  const tasks = useWorkshopStore((s) => s.tasks);
  const assignedCount = tasks.filter(
    (t) => t.assignedAgent === agent.name && t.status !== "completed",
  ).length;

  const statusMap = {
    online: "online",
    offline: "offline",
    busy: "warning",
  } as const;

  return (
    <GlassCard>
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <StatusIndicator status={statusMap[agent.status]} size="sm" />
          <h4 className="text-sm font-medium text-foreground">{agent.name}</h4>
        </div>
        <Button
          size="icon-xs"
          variant="ghost"
          className={
            agent.status === "online" || agent.status === "busy"
              ? "text-[var(--accent-red)]"
              : "text-[var(--accent-green)]"
          }
        >
          {agent.status === "online" || agent.status === "busy" ? (
            <Square className="h-3 w-3" />
          ) : (
            <Play className="h-3 w-3" />
          )}
        </Button>
      </div>

      <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
        {agent.soulSummary}
      </p>

      <div className="flex items-center gap-2 text-[10px] text-muted-foreground/70">
        <Badge variant="outline" className="text-[10px] py-0">
          {agent.model}
        </Badge>
        {assignedCount > 0 && (
          <span className="text-[var(--accent-cyan)]">
            {assignedCount} task{assignedCount !== 1 ? "s" : ""}
          </span>
        )}
        <span className="ml-auto">{agent.lastActivity}</span>
      </div>
    </GlassCard>
  );
}

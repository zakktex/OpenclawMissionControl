"use client";

import { useGatewayStore } from "@/stores/gateway-store";
import { GlassPanel } from "@/components/ui/glass-panel";
import { GlowText } from "@/components/ui/glow-text";
import { SystemLabel } from "@/components/ui/system-label";
import { StatusIndicator } from "@/components/ui/status-indicator";
import { Activity } from "lucide-react";

export function QuickStatusPanel() {
  const { activeSessions, queuedTasks, memoryHealth } = useGatewayStore();

  const healthStatus = {
    healthy: "online",
    warning: "warning",
    critical: "offline",
  } as const;

  return (
    <GlassPanel>
      <div className="flex items-center gap-2 mb-4">
        <Activity className="h-4 w-4 text-[var(--accent-cyan)]" />
        <GlowText
          color="cyan"
          className="text-xs font-semibold uppercase tracking-wider"
        >
          Quick Status
        </GlowText>
      </div>

      <div className="flex flex-col gap-3">
        <SystemLabel label="Active Sessions" value={String(activeSessions)} />
        <SystemLabel label="Queued Tasks" value={String(queuedTasks)} />
        <div className="flex flex-col gap-1">
          <span className="text-xs uppercase tracking-wider text-muted-foreground">
            Memory
          </span>
          <StatusIndicator
            status={healthStatus[memoryHealth]}
            label={memoryHealth}
            size="sm"
          />
        </div>
      </div>
    </GlassPanel>
  );
}

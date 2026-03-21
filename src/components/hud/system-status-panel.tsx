"use client";

import { useGatewayStore } from "@/stores/gateway-store";
import { GlassPanel } from "@/components/ui/glass-panel";
import { SystemLabel } from "@/components/ui/system-label";
import { StatusIndicator } from "@/components/ui/status-indicator";
import { GlowText } from "@/components/ui/glow-text";
import { Shield, Server } from "lucide-react";

export function SystemStatusPanel() {
  const { gateway, connectionStatus } = useGatewayStore();

  const gatewayStatus = connectionStatus === "connected" ? "online" : "offline";

  return (
    <GlassPanel>
      <div className="flex items-center gap-2 mb-4">
        <Server className="h-4 w-4 text-[var(--accent-cyan)]" />
        <GlowText
          color="cyan"
          className="text-xs font-semibold uppercase tracking-wider"
        >
          System Status
        </GlowText>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-xs uppercase tracking-wider text-muted-foreground">
            Gateway
          </span>
          <StatusIndicator
            status={gatewayStatus}
            label={gatewayStatus}
            size="md"
          />
        </div>

        <SystemLabel label="Uptime" value={gateway?.uptime ?? "—"} />
        <SystemLabel label="Version" value={gateway?.version ?? "—"} />
        <SystemLabel label="OS" value={gateway?.os ?? "—"} />
        <SystemLabel label="Host" value={gateway?.hostname ?? "—"} />

        <div className="flex flex-col gap-1">
          <span className="text-xs uppercase tracking-wider text-muted-foreground">
            Security
          </span>
          <div className="flex items-center gap-1.5">
            <Shield className="h-3.5 w-3.5 text-[var(--accent-green)]" />
            <span className="font-mono text-sm text-[var(--accent-green)]">
              {gateway?.security === "active" ? "Active" : "Inactive"}
            </span>
          </div>
        </div>
      </div>
    </GlassPanel>
  );
}

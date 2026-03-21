"use client";

import { useGatewayStore } from "@/stores/gateway-store";
import { GlassPanel } from "@/components/ui/glass-panel";
import { GlowText } from "@/components/ui/glow-text";
import { StatusIndicator } from "@/components/ui/status-indicator";
import { SystemLabel } from "@/components/ui/system-label";
import { Radio } from "lucide-react";

export function ChannelStatusPanel() {
  const channels = useGatewayStore((s) => s.channels);

  return (
    <GlassPanel>
      <div className="flex items-center gap-2 mb-4">
        <Radio className="h-4 w-4 text-[var(--accent-cyan)]" />
        <GlowText
          color="cyan"
          className="text-xs font-semibold uppercase tracking-wider"
        >
          Channels
        </GlowText>
      </div>

      <div className="flex flex-col gap-3">
        {channels.map((channel) => (
          <div key={channel.name} className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <StatusIndicator
                  status={channel.status === "connected" ? "online" : "offline"}
                  size="sm"
                />
                <span className="text-sm font-medium">{channel.name}</span>
              </div>
              {channel.botName && (
                <span className="text-[10px] font-mono text-muted-foreground">
                  {channel.botName}
                </span>
              )}
            </div>
            <SystemLabel
              label="Messages"
              value={channel.messageCount.toLocaleString()}
            />
          </div>
        ))}

        {channels.length === 0 && (
          <p className="text-xs text-muted-foreground">No channels connected</p>
        )}
      </div>
    </GlassPanel>
  );
}

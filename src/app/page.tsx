"use client";

import { SystemStatusPanel } from "@/components/hud/system-status-panel";
import { AgentCardGrid } from "@/components/hud/agent-card-grid";
import { ChannelStatusPanel } from "@/components/hud/channel-status-panel";
import { QuickStatusPanel } from "@/components/hud/quick-status-panel";

export default function Home() {
  return (
    <>
      <SystemStatusPanel />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AgentCardGrid />
        </div>
        <div className="space-y-6">
          <ChannelStatusPanel />
          <QuickStatusPanel />
        </div>
      </div>
    </>
  );
}

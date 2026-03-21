"use client";

import { Sidebar } from "@/components/layout/sidebar";
import { TopBar } from "@/components/layout/top-bar";
import { SystemStatusPanel } from "@/components/hud/system-status-panel";
import { AgentCardGrid } from "@/components/hud/agent-card-grid";
import { ChannelStatusPanel } from "@/components/hud/channel-status-panel";
import { QuickStatusPanel } from "@/components/hud/quick-status-panel";
import { useGatewayConnection } from "@/hooks/use-gateway-connection";

export default function Home() {
  useGatewayConnection();

  return (
    <div className="flex h-screen">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />

        <main className="flex-1 overflow-auto p-6 space-y-6">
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
        </main>
      </div>
    </div>
  );
}

"use client";

import { Sidebar } from "@/components/layout/sidebar";
import { TopBar } from "@/components/layout/top-bar";
import { useGatewayConnection } from "@/hooks/use-gateway-connection";

export function AppShell({ children }: { children: React.ReactNode }) {
  useGatewayConnection();

  return (
    <div className="flex h-screen">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />

        <main className="flex-1 overflow-auto p-6 space-y-6">{children}</main>
      </div>
    </div>
  );
}

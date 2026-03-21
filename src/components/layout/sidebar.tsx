"use client";

import { cn } from "@/lib/utils";
import { useGatewayStore } from "@/stores/gateway-store";
import { StatusIndicator } from "@/components/ui/status-indicator";
import {
  LayoutDashboard,
  Kanban,
  Users,
  BarChart3,
  Clock,
  Radio,
  Wrench,
} from "lucide-react";

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  enabled: boolean;
}

const navItems: NavItem[] = [
  {
    id: "hud",
    label: "HUD",
    icon: <LayoutDashboard className="h-4 w-4" />,
    enabled: true,
  },
  {
    id: "workshop",
    label: "Workshop",
    icon: <Kanban className="h-4 w-4" />,
    enabled: false,
  },
  {
    id: "clients",
    label: "Clients",
    icon: <Users className="h-4 w-4" />,
    enabled: false,
  },
  {
    id: "usage",
    label: "Usage",
    icon: <BarChart3 className="h-4 w-4" />,
    enabled: false,
  },
  {
    id: "cron",
    label: "Cron",
    icon: <Clock className="h-4 w-4" />,
    enabled: false,
  },
  {
    id: "intel",
    label: "Intel",
    icon: <Radio className="h-4 w-4" />,
    enabled: false,
  },
  {
    id: "skills",
    label: "Skills",
    icon: <Wrench className="h-4 w-4" />,
    enabled: false,
  },
];

export function Sidebar() {
  const connectionStatus = useGatewayStore((s) => s.connectionStatus);

  const statusMap = {
    connected: "online",
    connecting: "connecting",
    disconnected: "offline",
    error: "offline",
  } as const;

  return (
    <aside className="hidden md:flex flex-col w-60 h-screen glass-lg border-r border-[var(--glass-border)]">
      {/* Logo + Title */}
      <div className="px-5 pt-5 pb-4">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/openclaw-logo-v2.png"
            alt="OpenClaw"
            width={32}
            height={32}
            className="rounded"
          />
          <div>
            <h1 className="text-sm font-semibold text-foreground tracking-wide">
              Mission Control
            </h1>
            <p className="text-[10px] text-muted-foreground">by Zakk</p>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="mx-4 h-px bg-[var(--glass-border)]" />

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            disabled={!item.enabled}
            className={cn(
              "flex items-center gap-3 w-full rounded-lg px-3 py-2.5 text-sm transition-all duration-200",
              item.enabled && item.id === "hud"
                ? "bg-[var(--glass-bg-hover)] text-[var(--accent-cyan)] border-l-2 border-[var(--accent-cyan)]"
                : item.enabled
                  ? "text-foreground/80 hover:bg-[var(--glass-bg-hover)] hover:text-foreground"
                  : "text-muted-foreground/30 cursor-not-allowed",
            )}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Divider */}
      <div className="mx-4 h-px bg-[var(--glass-border)]" />

      {/* Gateway Status */}
      <div className="px-5 py-4">
        <StatusIndicator
          status={statusMap[connectionStatus]}
          label={
            connectionStatus === "connected"
              ? "Gateway Online"
              : connectionStatus
          }
          size="sm"
        />
      </div>
    </aside>
  );
}

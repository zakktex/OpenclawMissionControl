"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
  href: string;
  icon: React.ReactNode;
  enabled: boolean;
}

const navItems: NavItem[] = [
  {
    id: "hud",
    label: "HUD",
    href: "/",
    icon: <LayoutDashboard className="h-4 w-4" />,
    enabled: true,
  },
  {
    id: "workshop",
    label: "Workshop",
    href: "/workshop",
    icon: <Kanban className="h-4 w-4" />,
    enabled: true,
  },
  {
    id: "clients",
    label: "Clients",
    href: "/clients",
    icon: <Users className="h-4 w-4" />,
    enabled: false,
  },
  {
    id: "usage",
    label: "Usage",
    href: "/usage",
    icon: <BarChart3 className="h-4 w-4" />,
    enabled: false,
  },
  {
    id: "cron",
    label: "Cron",
    href: "/cron",
    icon: <Clock className="h-4 w-4" />,
    enabled: false,
  },
  {
    id: "intel",
    label: "Intel",
    href: "/intel",
    icon: <Radio className="h-4 w-4" />,
    enabled: false,
  },
  {
    id: "skills",
    label: "Skills",
    href: "/skills",
    icon: <Wrench className="h-4 w-4" />,
    enabled: false,
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const connectionStatus = useGatewayStore((s) => s.connectionStatus);

  const statusMap = {
    connected: "online",
    connecting: "connecting",
    disconnected: "offline",
    error: "offline",
  } as const;

  const isActive = (item: NavItem) => {
    if (item.href === "/") return pathname === "/";
    return pathname.startsWith(item.href);
  };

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
      <nav className="flex-1 px-3 py-4 space-y-1.5">
        {navItems.map((item) =>
          item.enabled ? (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "flex items-center gap-3 w-full rounded-xl px-3 py-2.5 text-sm transition-all duration-300",
                isActive(item)
                  ? "glass-bright text-[var(--accent-cyan)] shadow-[0_0_12px_var(--accent-cyan-dim),inset_0_1px_0_rgba(255,255,255,0.06)]"
                  : "text-foreground/70 hover:glass hover:text-foreground",
              )}
            >
              <span
                className={cn(
                  "transition-all duration-300",
                  isActive(item) &&
                    "drop-shadow-[0_0_6px_var(--accent-cyan-dim)]",
                )}
              >
                {item.icon}
              </span>
              <span>{item.label}</span>
            </Link>
          ) : (
            <span
              key={item.id}
              className="flex items-center gap-3 w-full rounded-xl px-3 py-2.5 text-sm text-muted-foreground/30 cursor-not-allowed"
            >
              {item.icon}
              <span>{item.label}</span>
            </span>
          ),
        )}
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

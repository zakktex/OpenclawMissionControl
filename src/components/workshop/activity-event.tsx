"use client";

import type { ActivityEvent as ActivityEventType } from "@/types/workshop";
import { cn } from "@/lib/utils";
import {
  Plus,
  ArrowRight,
  CheckCircle,
  Zap,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

const eventConfig: Record<
  ActivityEventType["type"],
  { icon: React.ReactNode; color: string }
> = {
  task_created: {
    icon: <Plus className="h-3 w-3" />,
    color: "text-[var(--accent-cyan)]",
  },
  task_moved: {
    icon: <ArrowRight className="h-3 w-3" />,
    color: "text-blue-400",
  },
  task_completed: {
    icon: <CheckCircle className="h-3 w-3" />,
    color: "text-[var(--accent-green)]",
  },
  agent_action: {
    icon: <Zap className="h-3 w-3" />,
    color: "text-purple-400",
  },
  approval_requested: {
    icon: <ShieldAlert className="h-3 w-3" />,
    color: "text-[var(--accent-amber)]",
  },
  approval_resolved: {
    icon: <ShieldCheck className="h-3 w-3" />,
    color: "text-[var(--accent-green)]",
  },
};

interface ActivityEventProps {
  event: ActivityEventType;
}

export function ActivityEvent({ event }: ActivityEventProps) {
  const config = eventConfig[event.type];

  return (
    <div className="flex items-start gap-2 py-2">
      <span className={cn("mt-0.5 shrink-0", config.color)}>{config.icon}</span>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-foreground/80 leading-relaxed">
          <span className="font-medium text-foreground">{event.agentName}</span>{" "}
          {event.description.replace(event.agentName, "").trim() ||
            event.description}
        </p>
        <span className="text-[10px] text-muted-foreground/50">
          {new Date(event.timestamp).toLocaleTimeString()}
        </span>
      </div>
    </div>
  );
}

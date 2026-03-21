"use client";

import { GlassPanel } from "@/components/ui/glass-panel";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useClientsStore } from "@/stores/clients-store";
import type { TimelineEventType } from "@/types/clients";
import { cn } from "@/lib/utils";
import {
  Send,
  Inbox,
  CheckCircle,
  Calendar,
  StickyNote,
  FileText,
  ArrowRightLeft,
  Clock,
} from "lucide-react";

const eventConfig: Record<
  TimelineEventType,
  { icon: React.ReactNode; color: string }
> = {
  email_sent: {
    icon: <Send className="h-3 w-3" />,
    color: "text-[var(--accent-cyan)]",
  },
  email_received: {
    icon: <Inbox className="h-3 w-3" />,
    color: "text-blue-400",
  },
  task_completed: {
    icon: <CheckCircle className="h-3 w-3" />,
    color: "text-[var(--accent-green)]",
  },
  meeting: {
    icon: <Calendar className="h-3 w-3" />,
    color: "text-[var(--accent-amber)]",
  },
  note: {
    icon: <StickyNote className="h-3 w-3" />,
    color: "text-purple-400",
  },
  document_added: {
    icon: <FileText className="h-3 w-3" />,
    color: "text-slate-400",
  },
  status_change: {
    icon: <ArrowRightLeft className="h-3 w-3" />,
    color: "text-[var(--accent-red)]",
  },
};

interface ClientTimelineProps {
  clientId: string;
}

export function ClientTimeline({ clientId }: ClientTimelineProps) {
  const getClientTimeline = useClientsStore((s) => s.getClientTimeline);
  const events = getClientTimeline(clientId);

  return (
    <GlassPanel>
      <div className="flex items-center gap-2 mb-4">
        <Clock className="h-4 w-4 text-[var(--accent-cyan)]" />
        <h3 className="text-sm font-semibold text-foreground">Timeline</h3>
      </div>

      <ScrollArea className="max-h-[400px]">
        <div className="relative pl-6">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-[var(--glass-border)]" />

          {events.map((event) => {
            const config = eventConfig[event.type];
            return (
              <div key={event.id} className="relative pb-4 last:pb-0">
                <span
                  className={cn(
                    "absolute left-[-17px] top-1 rounded-full p-1 bg-background",
                    config.color,
                  )}
                >
                  {config.icon}
                </span>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <h4 className="text-xs font-medium text-foreground">
                      {event.title}
                    </h4>
                    {event.agentName && (
                      <span className="text-[10px] text-muted-foreground">
                        by {event.agentName}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    {event.description}
                  </p>
                  <span className="text-[10px] text-muted-foreground/50">
                    {new Date(event.timestamp).toLocaleDateString()} at{" "}
                    {new Date(event.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              </div>
            );
          })}

          {events.length === 0 && (
            <p className="text-xs text-muted-foreground/50 text-center py-4">
              No timeline events
            </p>
          )}
        </div>
      </ScrollArea>
    </GlassPanel>
  );
}

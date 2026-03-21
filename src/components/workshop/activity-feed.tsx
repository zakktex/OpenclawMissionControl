"use client";

import { GlassPanel } from "@/components/ui/glass-panel";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useWorkshopStore } from "@/stores/workshop-store";
import { ActivityEvent } from "./activity-event";
import { Activity } from "lucide-react";

export function ActivityFeed() {
  const activity = useWorkshopStore((s) => s.activity);

  return (
    <GlassPanel className="flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="h-4 w-4 text-[var(--accent-cyan)]" />
        <h3 className="text-sm font-semibold text-foreground">Activity</h3>
      </div>

      <ScrollArea className="flex-1 -mx-2 px-2">
        <div className="divide-y divide-[var(--glass-border)]">
          {activity.map((event) => (
            <ActivityEvent key={event.id} event={event} />
          ))}
        </div>
        {activity.length === 0 && (
          <p className="text-xs text-muted-foreground/50 text-center py-8">
            No activity yet
          </p>
        )}
      </ScrollArea>
    </GlassPanel>
  );
}

"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { GlassPanel } from "@/components/ui/glass-panel";
import { StatusIndicator } from "@/components/ui/status-indicator";
import { TaskCard } from "./task-card";
import type { Task, TaskStatus } from "@/types/workshop";

const columnConfig: Record<
  TaskStatus,
  { label: string; status: "connecting" | "warning" | "online" }
> = {
  queued: { label: "Queued", status: "connecting" },
  in_action: { label: "In Action", status: "warning" },
  completed: { label: "Completed", status: "online" },
};

interface KanbanColumnProps {
  status: TaskStatus;
  tasks: Task[];
  onTaskClick: (task: Task) => void;
}

export function KanbanColumn({
  status,
  tasks,
  onTaskClick,
}: KanbanColumnProps) {
  const { setNodeRef } = useDroppable({ id: status });
  const config = columnConfig[status];

  const sorted = [...tasks].sort(
    (a, b) => b.momentum + b.relevance - (a.momentum + a.relevance),
  );

  return (
    <GlassPanel className="flex flex-col min-h-[300px]">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <StatusIndicator status={config.status} size="sm" />
          <h3 className="text-sm font-semibold text-foreground">
            {config.label}
          </h3>
        </div>
        <span className="text-xs font-mono text-muted-foreground">
          {tasks.length}
        </span>
      </div>

      <SortableContext
        items={sorted.map((t) => t.id)}
        strategy={verticalListSortingStrategy}
      >
        <div ref={setNodeRef} className="flex-1 space-y-2 min-h-[100px]">
          {sorted.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onClick={() => onTaskClick(task)}
            />
          ))}
          {sorted.length === 0 && (
            <div className="flex items-center justify-center h-24 text-xs text-muted-foreground/50 border border-dashed border-[var(--glass-border)] rounded-lg">
              Drop tasks here
            </div>
          )}
        </div>
      </SortableContext>
    </GlassPanel>
  );
}

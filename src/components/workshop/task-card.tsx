"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import type { Task } from "@/types/workshop";
import { cn } from "@/lib/utils";
import { GripVertical, AlertTriangle } from "lucide-react";

const priorityColors: Record<Task["priority"], string> = {
  low: "bg-slate-500/20 text-slate-400 border-slate-500/30",
  medium: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  high: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  urgent: "bg-red-500/20 text-red-400 border-red-500/30",
};

interface TaskCardProps {
  task: Task;
  onClick: () => void;
}

export function TaskCard({ task, onClick }: TaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id, data: { task } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const score = Math.round((task.momentum + task.relevance) / 2);

  return (
    <div ref={setNodeRef} style={style} {...attributes}>
      <GlassCard
        hover
        className={cn(
          "cursor-pointer",
          isDragging && "opacity-50",
          task.requiresApproval && "border-[var(--accent-amber)]/40",
        )}
        onClick={onClick}
      >
        <div className="flex items-start gap-2">
          <button
            {...listeners}
            className="mt-0.5 text-muted-foreground/40 hover:text-muted-foreground cursor-grab active:cursor-grabbing"
          >
            <GripVertical className="h-4 w-4" />
          </button>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <h4 className="text-sm font-medium text-foreground truncate">
                {task.title}
              </h4>
              {task.requiresApproval && (
                <AlertTriangle className="h-3.5 w-3.5 text-[var(--accent-amber)] shrink-0" />
              )}
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <span
                className={cn(
                  "inline-flex items-center rounded-md border px-1.5 py-0.5 text-[10px] font-medium",
                  priorityColors[task.priority],
                )}
              >
                {task.priority}
              </span>
              <span className="text-[11px] text-muted-foreground">
                {task.assignedAgent}
              </span>
              <span className="ml-auto text-[11px] font-mono text-[var(--accent-cyan)]">
                {score}
              </span>
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

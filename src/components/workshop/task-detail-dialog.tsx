"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useWorkshopStore } from "@/stores/workshop-store";
import type { Task, TaskStatus } from "@/types/workshop";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";
import {
  ArrowRight,
  Trash2,
  AlertTriangle,
  Clock,
  Target,
  Zap,
} from "lucide-react";

const priorityColors: Record<Task["priority"], string> = {
  low: "bg-slate-500/20 text-slate-400 border-slate-500/30",
  medium: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  high: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  urgent: "bg-red-500/20 text-red-400 border-red-500/30",
};

const statusLabels: Record<TaskStatus, string> = {
  queued: "Queued",
  in_action: "In Action",
  completed: "Completed",
};

const nextStatus: Partial<Record<TaskStatus, TaskStatus>> = {
  queued: "in_action",
  in_action: "completed",
};

interface TaskDetailDialogProps {
  task: Task | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function TaskDetailDialog({
  task,
  open,
  onOpenChange,
}: TaskDetailDialogProps) {
  const moveTask = useWorkshopStore((s) => s.moveTask);
  const removeTask = useWorkshopStore((s) => s.removeTask);

  if (!task) return null;

  const next = nextStatus[task.status];

  const handleMove = () => {
    if (next) {
      moveTask(task.id, next);
      onOpenChange(false);
    }
  };

  const handleDelete = () => {
    removeTask(task.id);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <DialogTitle>{task.title}</DialogTitle>
            {task.requiresApproval && (
              <AlertTriangle className="h-4 w-4 text-[var(--accent-amber)]" />
            )}
          </div>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium",
                priorityColors[task.priority],
              )}
            >
              {task.priority}
            </span>
            <Badge variant="secondary">{statusLabels[task.status]}</Badge>
            <span className="text-xs text-muted-foreground">
              {task.assignedAgent}
            </span>
            {task.clientSlug && (
              <Badge variant="outline">{task.clientSlug}</Badge>
            )}
          </div>

          {task.description && (
            <p className="text-sm text-muted-foreground">{task.description}</p>
          )}

          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Zap className="h-3 w-3 text-[var(--accent-amber)]" />
              Momentum: {task.momentum}
            </span>
            <span className="flex items-center gap-1">
              <Target className="h-3 w-3 text-[var(--accent-cyan)]" />
              Relevance: {task.relevance}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {new Date(task.createdAt).toLocaleDateString()}
            </span>
          </div>

          {task.contextTags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {task.contextTags.map((tag) => (
                <Badge key={tag} variant="outline" className="text-[10px]">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          {task.report && (
            <div className="rounded-lg border border-[var(--glass-border)] p-4 bg-[var(--glass-bg)]">
              <h4 className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wider">
                Completion Report
              </h4>
              <div className="prose prose-invert prose-sm max-w-none text-foreground/80">
                <ReactMarkdown>{task.report}</ReactMarkdown>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="destructive" size="sm" onClick={handleDelete}>
            <Trash2 className="h-3.5 w-3.5 mr-1" />
            Delete
          </Button>
          {next && (
            <Button size="sm" onClick={handleMove}>
              Move to {statusLabels[next]}
              <ArrowRight className="h-3.5 w-3.5 ml-1" />
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

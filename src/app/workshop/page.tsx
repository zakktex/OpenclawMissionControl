"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { KanbanBoard } from "@/components/workshop/kanban-board";
import { TaskCreateDialog } from "@/components/workshop/task-create-dialog";
import { TaskDetailDialog } from "@/components/workshop/task-detail-dialog";
import { ApprovalQueue } from "@/components/workshop/approval-queue";
import { AgentManagement } from "@/components/workshop/agent-management";
import { ActivityFeed } from "@/components/workshop/activity-feed";
import type { Task } from "@/types/workshop";
import { Plus } from "lucide-react";

export default function WorkshopPage() {
  const [createOpen, setCreateOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
    setDetailOpen(true);
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <div />
        <Button size="sm" onClick={() => setCreateOpen(true)}>
          <Plus className="h-4 w-4 mr-1" />
          New Task
        </Button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_280px] gap-6">
        <div className="space-y-6">
          <KanbanBoard onTaskClick={handleTaskClick} />
          <ApprovalQueue />
          <AgentManagement />
        </div>

        <div className="xl:h-[calc(100vh-10rem)]">
          <ActivityFeed />
        </div>
      </div>

      <TaskCreateDialog open={createOpen} onOpenChange={setCreateOpen} />
      <TaskDetailDialog
        task={selectedTask}
        open={detailOpen}
        onOpenChange={setDetailOpen}
      />
    </>
  );
}

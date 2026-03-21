import { create } from "zustand";
import type {
  Task,
  TaskStatus,
  ApprovalItem,
  ActivityEvent,
  ActivityEventType,
} from "@/types/workshop";
import {
  mockTasks,
  mockApprovals,
  mockActivity,
} from "@/lib/mock-workshop-data";

const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

interface WorkshopStore {
  tasks: Task[];
  approvals: ApprovalItem[];
  activity: ActivityEvent[];

  addTask: (task: Omit<Task, "id" | "createdAt" | "updatedAt">) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  moveTask: (id: string, newStatus: TaskStatus) => void;
  removeTask: (id: string) => void;

  approveItem: (approvalId: string) => void;
  rejectItem: (approvalId: string) => void;

  addActivity: (event: Omit<ActivityEvent, "id" | "timestamp">) => void;
}

let nextId = 100;

export const useWorkshopStore = create<WorkshopStore>((set, get) => ({
  tasks: isDemoMode ? mockTasks : [],
  approvals: isDemoMode ? mockApprovals : [],
  activity: isDemoMode ? mockActivity : [],

  addTask: (taskData) => {
    const now = new Date().toISOString();
    const task: Task = {
      ...taskData,
      id: `t${nextId++}`,
      createdAt: now,
      updatedAt: now,
    };
    set((s) => ({ tasks: [...s.tasks, task] }));
    get().addActivity({
      type: "task_created",
      agentName: task.assignedAgent,
      description: `Created task "${task.title}"`,
      taskId: task.id,
    });
  },

  updateTask: (id, updates) =>
    set((s) => ({
      tasks: s.tasks.map((t) =>
        t.id === id
          ? { ...t, ...updates, updatedAt: new Date().toISOString() }
          : t,
      ),
    })),

  moveTask: (id, newStatus) => {
    const task = get().tasks.find((t) => t.id === id);
    if (!task || task.status === newStatus) return;

    const updates: Partial<Task> = {
      status: newStatus,
      updatedAt: new Date().toISOString(),
    };
    if (newStatus === "completed") {
      updates.completedAt = new Date().toISOString();
    }

    set((s) => ({
      tasks: s.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
    }));

    const statusLabels: Record<TaskStatus, string> = {
      queued: "Queued",
      in_action: "In Action",
      completed: "Completed",
    };

    const eventType: ActivityEventType =
      newStatus === "completed" ? "task_completed" : "task_moved";

    get().addActivity({
      type: eventType,
      agentName: task.assignedAgent,
      description:
        newStatus === "completed"
          ? `Completed "${task.title}"`
          : `Moved "${task.title}" to ${statusLabels[newStatus]}`,
      taskId: id,
    });
  },

  removeTask: (id) =>
    set((s) => ({
      tasks: s.tasks.filter((t) => t.id !== id),
      approvals: s.approvals.filter((a) => a.taskId !== id),
    })),

  approveItem: (approvalId) => {
    const approval = get().approvals.find((a) => a.id === approvalId);
    if (!approval) return;

    set((s) => ({
      approvals: s.approvals.filter((a) => a.id !== approvalId),
    }));

    get().addActivity({
      type: "approval_resolved",
      agentName: approval.agentName,
      description: `Approved: ${approval.summary}`,
      taskId: approval.taskId,
    });
  },

  rejectItem: (approvalId) => {
    const approval = get().approvals.find((a) => a.id === approvalId);
    if (!approval) return;

    set((s) => ({
      approvals: s.approvals.filter((a) => a.id !== approvalId),
    }));

    get().addActivity({
      type: "approval_resolved",
      agentName: approval.agentName,
      description: `Rejected: ${approval.summary}`,
      taskId: approval.taskId,
    });
  },

  addActivity: (eventData) =>
    set((s) => ({
      activity: [
        {
          ...eventData,
          id: `e${nextId++}`,
          timestamp: new Date().toISOString(),
        },
        ...s.activity,
      ],
    })),
}));

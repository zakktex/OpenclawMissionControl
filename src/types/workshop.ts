export type TaskStatus = "queued" | "in_action" | "completed";
export type TaskPriority = "low" | "medium" | "high" | "urgent";

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  assignedAgent: string;
  clientSlug?: string;
  priority: TaskPriority;
  momentum: number;
  relevance: number;
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
  report?: string;
  requiresApproval: boolean;
  contextTags: string[];
}

export interface ApprovalItem {
  id: string;
  taskId: string;
  type: "email" | "action" | "deploy" | "other";
  summary: string;
  agentName: string;
  createdAt: string;
}

export type ActivityEventType =
  | "task_created"
  | "task_moved"
  | "task_completed"
  | "agent_action"
  | "approval_requested"
  | "approval_resolved";

export interface ActivityEvent {
  id: string;
  type: ActivityEventType;
  agentName: string;
  description: string;
  timestamp: string;
  taskId?: string;
}

export type ClientStatus = "active" | "prospect" | "inactive" | "churned";

export interface ClientContact {
  name: string;
  role: string;
  email: string;
  primary: boolean;
}

export interface ClientProfile {
  id: string;
  slug: string;
  companyName: string;
  status: ClientStatus;
  contacts: ClientContact[];
  tags: string[];
  industry: string;
  website?: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export type TimelineEventType =
  | "email_sent"
  | "email_received"
  | "task_completed"
  | "meeting"
  | "note"
  | "document_added"
  | "status_change";

export interface TimelineEvent {
  id: string;
  clientId: string;
  type: TimelineEventType;
  title: string;
  description: string;
  agentName?: string;
  timestamp: string;
}

export interface ClientDocument {
  id: string;
  clientId: string;
  name: string;
  type: "pdf" | "doc" | "md" | "other";
  size: string;
  addedAt: string;
  status: "pending" | "digested" | "failed";
}

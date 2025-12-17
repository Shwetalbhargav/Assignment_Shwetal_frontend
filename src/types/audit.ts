export type AuditEntity = "TASK" | "USER" | "NOTIFICATION";
export type AuditAction =
  | "TASK_CREATED"
  | "TASK_UPDATED"
  | "TASK_DELETED"
  | "STATUS_CHANGED"
  | "PRIORITY_CHANGED"
  | "ASSIGNEE_CHANGED"
  | "USER_LOGGED_IN"
  | "USER_LOGGED_OUT";

export interface AuditLog {
  id: string;

  actorId: string; // who did it
  entity: AuditEntity;
  entityId: string;

  action: AuditAction;

  // optional: store what changed (server-dependent)
  meta?: Record<string, unknown>;

  createdAt?: string; // ISO
}

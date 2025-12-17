export type NotificationType = "TASK_ASSIGNED" | "TASK_UPDATED" | "SYSTEM";

export interface Notification {
  id: string;

  userId: string; // receiver
  type: NotificationType;

  title: string;
  message: string;

  taskId?: string;

  isRead: boolean;

  createdAt?: string; // ISO
}

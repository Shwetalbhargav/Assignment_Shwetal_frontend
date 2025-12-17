export type TaskPriority = "Low" | "Medium" | "High" | "Urgent";
export type TaskStatus = "To Do" | "In Progress" | "Review" | "Completed";

export interface Task {
  id: string;

  title: string;
  description: string;
  dueDate: string; // ISO string

  priority: TaskPriority;
  status: TaskStatus;

  creatorId: string;
  assignedToId: string | null;

  createdAt?: string; // ISO
  updatedAt?: string; // ISO
}

// Helpful for create/update payloads
export type CreateTaskInput = Omit<Task, "id" | "createdAt" | "updatedAt">;
export type UpdateTaskInput = Partial<Omit<Task, "id" | "creatorId" | "createdAt" | "updatedAt">>;

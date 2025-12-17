// src/features/tasks/schemas/task.schemas.ts
import { z } from "zod";

export const TaskPriorityEnum = z.enum(["Low", "Medium", "High", "Urgent"]);
export type TaskPriority = z.infer<typeof TaskPriorityEnum>;

export const TaskStatusEnum = z.enum([
  "To Do",
  "In Progress",
  "Review",
  "Completed",
]);
export type TaskStatus = z.infer<typeof TaskStatusEnum>;

export const taskSchema = z.object({
  id: z.string(),
  title: z.string().max(100),
  description: z.string().optional().nullable(),
  dueDate: z.string().datetime().nullable().optional(), // API usually returns ISO string
  priority: TaskPriorityEnum,
  status: TaskStatusEnum,
  creatorId: z.string(),
  assignedToId: z.string().nullable().optional(),
  createdAt: z.string().datetime().optional(),
  updatedAt: z.string().datetime().optional(),
});

export type Task = z.infer<typeof taskSchema>;

export const taskListSchema = z.array(taskSchema);

export const createTaskSchema = z.object({
  title: z.string().min(1, "Title is required").max(100, "Max 100 chars"),
  description: z.string().optional(),
  dueDate: z
    .string()
    .optional()
    .refine((v) => !v || !Number.isNaN(Date.parse(v)), "Invalid date"),
  priority: TaskPriorityEnum.default("Medium"),
  status: TaskStatusEnum.default("To Do"),
  assignedToId: z.string().optional().nullable(),
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;

export const updateTaskSchema = createTaskSchema.partial().extend({
  id: z.string(),
});

export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;

export type TasksQueryParams = {
  status?: TaskStatus;
  priority?: TaskPriority;
  sortBy?: "dueDate";
  sortOrder?: "asc" | "desc";
  q?: string;
};

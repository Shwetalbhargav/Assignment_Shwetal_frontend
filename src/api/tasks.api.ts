import { http } from "./http";

export type TaskPriority = "Low" | "Medium" | "High" | "Urgent";
export type TaskStatus = "To Do" | "In Progress" | "Review" | "Completed";

export type Task = {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  priority: TaskPriority;
  status: TaskStatus;
  creatorId: string;
  assignedToId: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ListTasksParams = {
  status?: TaskStatus;
  priority?: TaskPriority;
  sortBy?: "dueDate";
  sortOrder?: "asc" | "desc";
};

export type CreateTaskInput = Omit<Task, "id" | "creatorId" | "createdAt" | "updatedAt">;
export type UpdateTaskInput = Partial<Omit<CreateTaskInput, "creatorId">>;

export const tasksApi = {
  list: async (params?: ListTasksParams) => {
    const { data } = await http.get<{ items: Task[] }>("/tasks", { params });
    return data;
  },

  getById: async (id: string) => {
    const { data } = await http.get<{ task: Task }>(`/tasks/${id}`);
    return data;
  },

  create: async (input: CreateTaskInput) => {
    const { data } = await http.post<{ task: Task }>("/tasks", input);
    return data;
  },

  update: async (id: string, input: UpdateTaskInput) => {
    const { data } = await http.patch<{ task: Task }>(`/tasks/${id}`, input);
    return data;
  },

  remove: async (id: string) => {
    const { data } = await http.delete<{ ok: true }>(`/tasks/${id}`);
    return data;
  },

  assign: async (id: string, assignedToId: string) => {
    const { data } = await http.patch<{ task: Task }>(`/tasks/${id}/assign`, { assignedToId });
    return data;
  },

  updateStatus: async (id: string, status: TaskStatus) => {
    const { data } = await http.patch<{ task: Task }>(`/tasks/${id}/status`, { status });
    return data;
  },
};

import { http } from "./http";

export type AuditLog = {
  id: string;
  actorId: string;
  taskId: string;
  action: string; // e.g. "STATUS_CHANGED"
  meta?: Record<string, any>;
  createdAt: string;
};

export const auditApi = {
  listByTask: async (taskId: string) => {
    const { data } = await http.get<{ items: AuditLog[] }>(`/audit/tasks/${taskId}`);
    return data;
  },

  listMine: async () => {
    const { data } = await http.get<{ items: AuditLog[] }>("/audit");
    return data;
  },
};

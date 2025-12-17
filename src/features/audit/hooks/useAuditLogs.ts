import { useQuery } from "@tanstack/react-query";
import { auditApi, type AuditLog } from "@/api/audit.api";

type UseAuditLogsArgs = {
  taskId?: string | null;
};

export function useAuditLogs(args: UseAuditLogsArgs = {}) {
  const taskId = args.taskId ?? null;

  return useQuery({
    queryKey: ["auditLogs", { scope: taskId ? "task" : "mine", taskId }],
    queryFn: async (): Promise<AuditLog[]> => {
      const res = taskId ? await auditApi.listByTask(taskId) : await auditApi.listMine();
      return res.items;
    },
    staleTime: 15_000,
  });
}

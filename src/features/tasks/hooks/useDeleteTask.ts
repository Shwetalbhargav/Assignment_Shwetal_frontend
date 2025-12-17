// src/features/tasks/hooks/useDeleteTask.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { tasksApi } from "@/api/tasks.api";
import { tasksKeys } from "./useTask";

export function useDeleteTask() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => tasksApi.remove(id),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: tasksKeys.all });
    },
  });
}

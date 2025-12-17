// src/features/tasks/hooks/useUpdateTask.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { tasksApi } from "@/api/tasks.api";
import { tasksKeys } from "./useTasks";
import type { Task, UpdateTaskInput, TasksQueryParams } from "../schemas/task.schemas";

export function useUpdateTask(activeParams: TasksQueryParams) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateTaskInput) => tasksApi.update(payload.id, payload),
    onMutate: async (payload) => {
      await qc.cancelQueries({ queryKey: tasksKeys.list(activeParams) });

      const prev = qc.getQueryData<Task[]>(tasksKeys.list(activeParams));

      if (prev) {
        qc.setQueryData<Task[]>(
          tasksKeys.list(activeParams),
          prev.map((t) => (t.id === payload.id ? { ...t, ...payload } as Task : t))
        );
      }

      return { prev };
    },
    onError: (_err, _payload, ctx) => {
      if (ctx?.prev) qc.setQueryData(tasksKeys.list(activeParams), ctx.prev);
    },
    onSettled: async () => {
      await qc.invalidateQueries({ queryKey: tasksKeys.all });
    },
  });
}

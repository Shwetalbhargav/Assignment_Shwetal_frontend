import { useMutation, useQueryClient } from "@tanstack/react-query";
import { tasksApi } from "@/api/tasks.api";
import { queryKeys } from "@/lib/queryKeys";
import type { Task } from "@/types/task";

type Vars = { taskId: string; status: Task["status"] };

function patchTaskInList(list: Task[] | undefined, taskId: string, patch: Partial<Task>) {
  if (!list) return list;
  return list.map((t) => (t.id === taskId ? { ...t, ...patch } : t));
}

export function useUpdateStatus() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({ taskId, status }: Vars) => {
      // server endpoint should return updated task
      return tasksApi.updateTask(taskId, { status });
    },

    onMutate: async ({ taskId, status }) => {
      // 1) cancel outgoing refetches so we don’t overwrite optimistic state
      await qc.cancelQueries({ queryKey: queryKeys.tasks.all });

      // 2) snapshot current cache for rollback
      const prevLists = qc.getQueriesData<Task[]>({ queryKey: queryKeys.tasks.all });
      const prevDetail = qc.getQueryData<Task>(queryKeys.tasks.detail(taskId));

      // 3) optimistic patch: list(s) + detail
      const now = new Date().toISOString();

      qc.setQueriesData<Task[]>({ queryKey: queryKeys.tasks.all }, (old) =>
        patchTaskInList(old, taskId, { status, updatedAt: now } as any)
      );

      qc.setQueryData<Task>(queryKeys.tasks.detail(taskId), (old) =>
        old ? ({ ...old, status, updatedAt: now } as any) : old
      );

      return { prevLists, prevDetail };
    },

    onError: (_err, vars, ctx) => {
      // rollback everything we touched
      if (ctx?.prevLists) {
        for (const [key, data] of ctx.prevLists) qc.setQueryData(key, data);
      }
      if (ctx?.prevDetail) {
        qc.setQueryData(queryKeys.tasks.detail(vars.taskId), ctx.prevDetail);
      }
    },

    onSuccess: (updatedTask, vars) => {
      // replace optimistic task with server truth
      qc.setQueriesData<Task[]>({ queryKey: queryKeys.tasks.all }, (old) =>
        patchTaskInList(old, vars.taskId, updatedTask)
      );
      qc.setQueryData(queryKeys.tasks.detail(vars.taskId), updatedTask);
    },

    onSettled: () => {
      // optional: light refetch to ensure list filters/sorting stay consistent
      qc.invalidateQueries({ queryKey: queryKeys.tasks.all });
    },
  });
}

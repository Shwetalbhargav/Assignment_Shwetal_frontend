import { useMutation, useQueryClient } from "@tanstack/react-query";
import { tasksApi } from "@/api/tasks.api";
import { tasksKeys } from "./useTasks";

/**
 * Assign a task to a user.
 * If your backend has a dedicated endpoint, replace mutationFn accordingly.
 */
export function useAssignTask() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (args: { taskId: string; assignedToId: string | null }) => {
      // Option A: generic update endpoint
      return tasksApi.update(args.taskId, { assignedToId: args.assignedToId });

      // Option B: if you have tasksApi.assign(...)
      // return tasksApi.assign(args.taskId, args.assignedToId);
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: tasksKeys.all });
    },
  });
}

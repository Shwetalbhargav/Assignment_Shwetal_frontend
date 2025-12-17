// src/features/tasks/hooks/useCreateTask.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { tasksApi } from "@/api/tasks.api";
import { tasksKeys } from "./useTasks";
import type { CreateTaskInput } from "../schemas/task.schemas";

export function useCreateTask() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateTaskInput) => tasksApi.create(payload),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: tasksKeys.all });
    },
  });
}

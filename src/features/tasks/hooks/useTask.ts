import { useQuery } from "@tanstack/react-query";
import { tasksApi } from "@/api/tasks.api";
import type { TasksQueryParams } from "../schemas/task.schemas";

export const tasksKeys = {
  all: ["tasks"] as const,
  list: (params: TasksQueryParams) => ["tasks", "list", params] as const,
};

export function useTasks(params: TasksQueryParams = {}) {
  return useQuery({
    queryKey: tasksKeys.list(params),
    queryFn: async () => tasksApi.list(params),
    staleTime: 15_000,
  });
}

// (optional) if any file imports default:
export default useTasks;

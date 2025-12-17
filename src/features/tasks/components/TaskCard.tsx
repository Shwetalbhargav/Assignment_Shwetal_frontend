import { useUpdateStatus } from "@/features/tasks/hooks/useUpdateStatus";
import type { Task } from "@/types/task";

const STATUSES: Task["status"][] = ["To Do", "In Progress", "Review", "Completed"];

export function TaskCard({ task }: { task: Task }) {
  const updateStatus = useUpdateStatus();

  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-base font-semibold">{task.title}</p>
          <p className="mt-1 text-sm text-slate-600 line-clamp-2">{task.description}</p>
        </div>

        <select
          className="rounded-xl border px-3 py-2 text-sm"
          value={task.status}
          disabled={updateStatus.isPending}
          onChange={(e) =>
            updateStatus.mutate({ taskId: task.id, status: e.target.value as Task["status"] })
          }
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {updateStatus.isPending && (
        <p className="mt-2 text-xs text-slate-500">Updating…</p>
      )}
    </div>
  );
}

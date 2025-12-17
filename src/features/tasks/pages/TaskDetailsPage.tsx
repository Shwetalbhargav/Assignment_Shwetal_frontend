import { useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { PageHeader } from "@/components/common/PageHeader";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ErrorState } from "@/components/common/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";

import { useTasks } from "../hooks/useTasks";
import { useUpdateStatus } from "../hooks/useUpdateStatus";
import { useAssignTask } from "../hooks/useAssignTask";
import type { TaskStatus } from "../schemas/task.schemas";
import { TaskStatusEnum } from "../schemas/task.schemas";
import { Select } from "@/components/ui/Select";
import { Input } from "@/components/ui/Input";

export default function TaskDetailsPage() {
  const { id } = useParams();
  const nav = useNavigate();

  // Simple + reliable: use the list query and find by id.
  // If you have tasksApi.getById, we can make a dedicated useTask() later.
  const list = useTasks({}); // ok even if your list supports params
  const task = useMemo(
    () => (list.data ?? []).find((t) => t.id === id),
    [list.data, id]
  );

  const updateStatus = useUpdateStatus();
  const assignTask = useAssignTask();

  if (list.isLoading) {
    return (
      <div className="mx-auto w-full max-w-4xl space-y-4 p-4 md:p-6">
        <Skeleton className="h-8 w-1/2" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  if (list.isError) {
    return (
      <div className="mx-auto w-full max-w-4xl p-4 md:p-6">
        <ErrorState
          title="Couldn’t load task"
          message={(list.error as any)?.message ?? "Please try again."}
          actionLabel="Back"
          onAction={() => nav(-1)}
        />
      </div>
    );
  }

  if (!task) {
    return (
      <div className="mx-auto w-full max-w-4xl p-4 md:p-6">
        <ErrorState
          title="Task not found"
          message="This task may have been deleted or you don’t have access."
          actionLabel="Back"
          onAction={() => nav(-1)}
        />
      </div>
    );
  }

  const isMutating = updateStatus.isPending || assignTask.isPending;

  return (
    <div className="mx-auto w-full max-w-4xl space-y-5 p-4 md:p-6">
      <PageHeader
        title={task.title}
        subtitle="Task details and quick actions."
        right={
          <Button variant="outline" onClick={() => nav(-1)}>
            Back
          </Button>
        }
      />

      <div className="rounded-2xl border bg-white p-4 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>{task.status}</Badge>
          <Badge variant="secondary">{task.priority}</Badge>
          <span className="text-xs text-slate-500">
            Due: {task.dueDate ? new Date(task.dueDate).toLocaleString() : "—"}
          </span>
        </div>

        {task.description ? (
          <p className="text-sm text-slate-700 whitespace-pre-wrap">
            {task.description}
          </p>
        ) : (
          <p className="text-sm text-slate-500">No description</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div className="rounded-2xl border bg-white p-4 shadow-sm space-y-2">
          <h3 className="text-sm font-semibold">Update Status</h3>
          <Select
            value={task.status}
            disabled={isMutating}
            onChange={(e) =>
              updateStatus.mutate({
                taskId: task.id,
                status: e.target.value as TaskStatus,
              })
            }
          >
            {TaskStatusEnum.options.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>
        </div>

        <div className="rounded-2xl border bg-white p-4 shadow-sm space-y-2">
          <h3 className="text-sm font-semibold">Assign Task</h3>
          <Input
            defaultValue={task.assignedToId ?? ""}
            placeholder="Enter userId (blank = unassign)"
            disabled={isMutating}
            onKeyDown={(e) => {
              if (e.key !== "Enter") return;
              const val = (e.currentTarget.value || "").trim();
              assignTask.mutate({
                taskId: task.id,
                assignedToId: val ? val : null,
              });
            }}
          />
          <p className="text-xs text-slate-500">
            Tip: press Enter to save assignment.
          </p>
        </div>
      </div>
    </div>
  );
}

// src/features/tasks/pages/TasksPage.tsx
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { ErrorState } from "@/components/common/ErrorState";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Badge } from "@/components/ui/Badge";

import { TaskSkeleton } from "../components/TaskSkeleton";
import { TaskForm } from "../components/TaskForm";
import { useTasks } from "../hooks/useTasks";
import { useCreateTask } from "../hooks/useCreateTask";
import { useDeleteTask } from "../hooks/useDeleteTask";
import { useUpdateTask } from "../hooks/useUpdateTask";
import { TaskPriorityEnum, TaskStatusEnum, type Task } from "../schemas/task.schemas";

export default function TasksPage() {
  const [status, setStatus] = useState<string>("");
  const [priority, setPriority] = useState<string>("");
  const [q, setQ] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const params = useMemo(
    () => ({
      status: (status || undefined) as any,
      priority: (priority || undefined) as any,
      q: q.trim() || undefined,
      sortBy: "dueDate" as const,
      sortOrder,
    }),
    [status, priority, q, sortOrder]
  );

  const list = useTasks(params);
  const createTask = useCreateTask();
  const deleteTask = useDeleteTask();
  const updateTask = useUpdateTask(params);

  const [editing, setEditing] = useState<Task | null>(null);

  return (
    <div className="mx-auto w-full max-w-5xl space-y-5 p-4 md:p-6">
      <PageHeader
        title="Tasks"
        subtitle="Create, update, and track work with smooth loading states."
        right={
          <Button
            onClick={() => setEditing({} as any)}
            aria-label="Create task"
          >
            + New Task
          </Button>
        }
      />

      {/* Filters */}
      <div className="rounded-2xl border bg-white p-4 shadow-sm">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
          <Input
            placeholder="Search title/description..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />

          <Select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All Status</option>
            {TaskStatusEnum.options.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>

          <Select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="">All Priority</option>
            {TaskPriorityEnum.options.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </Select>

          <Select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
          >
            <option value="asc">Due Date: Asc</option>
            <option value="desc">Due Date: Desc</option>
          </Select>
        </div>
      </div>

      {/* Create / Edit panel (simple inline) */}
      {editing && (
        <div className="rounded-2xl border bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-semibold">
              {"id" in (editing as any) && (editing as any).id ? "Edit Task" : "New Task"}
            </h2>
            <Button variant="ghost" onClick={() => setEditing(null)}>
              Close
            </Button>
          </div>

          <TaskForm
            initial={(editing as any).id ? editing : null}
            submitLabel={(editing as any).id ? "Update" : "Create"}
            isSubmitting={createTask.isPending || updateTask.isPending}
            onSubmit={async (values) => {
              if ((editing as any).id) {
                await updateTask.mutateAsync({ id: (editing as any).id, ...values });
              } else {
                await createTask.mutateAsync(values);
              }
              setEditing(null);
            }}
          />
        </div>
      )}

      {/* List */}
      {list.isLoading ? (
        <TaskSkeleton />
      ) : list.isError ? (
        <ErrorState
          title="Couldn’t load tasks"
          message={(list.error as any)?.message ?? "Please try again."}
          actionLabel="Retry"
          onAction={() => list.refetch()}
        />
      ) : !list.data?.length ? (
        <EmptyState
          title="No tasks yet"
          message="Create your first task and it’ll show up here."
          actionLabel="+ New Task"
          onAction={() => setEditing({} as any)}
        />
      ) : (
        <div className="space-y-3">
          {list.data.map((t) => (
            <div
              key={t.id}
              className="rounded-2xl border bg-white p-4 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate text-base font-semibold">{t.title}</h3>
                    <Badge>{t.status}</Badge>
                    <Badge variant="secondary">{t.priority}</Badge>
                  </div>

                  {t.description ? (
                    <p className="mt-1 line-clamp-2 text-sm text-slate-600">
                      {t.description}
                    </p>
                  ) : null}

                  <p className="mt-2 text-xs text-slate-500">
                    Due: {t.dueDate ? new Date(t.dueDate).toLocaleString() : "—"} · Assignee:{" "}
                    {t.assignedToId ?? "—"}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setEditing(t)}
                    disabled={updateTask.isPending}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={() => deleteTask.mutate(t.id)}
                    disabled={deleteTask.isPending}
                  >
                    {deleteTask.isPending ? "Deleting..." : "Delete"}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

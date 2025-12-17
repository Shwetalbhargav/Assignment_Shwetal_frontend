import { EmptyState } from "@/components/common/EmptyState";
import { ErrorState } from "@/components/common/ErrorState";
import type { Task, TaskStatus } from "../schemas/task.schemas";
import { TaskSkeleton } from "./TaskSkeleton";
import { TaskCard } from "./TaskCard";

type Props = {
  tasks?: Task[];
  isLoading?: boolean;
  isError?: boolean;
  errorMessage?: string;
  onRetry?: () => void;

  onEdit?: (task: Task) => void;
  onDelete?: (id: string) => void;
  onStatusChange?: (id: string, status: TaskStatus) => void;
  onOpen?: (id: string) => void;

  isMutating?: boolean;
};

export function TaskList({
  tasks,
  isLoading,
  isError,
  errorMessage,
  onRetry,
  onEdit,
  onDelete,
  onStatusChange,
  onOpen,
  isMutating,
}: Props) {
  if (isLoading) return <TaskSkeleton />;

  if (isError) {
    return (
      <ErrorState
        title="Couldn’t load tasks"
        message={errorMessage ?? "Please try again."}
        actionLabel="Retry"
        onAction={onRetry}
      />
    );
  }

  if (!tasks?.length) {
    return (
      <EmptyState
        title="No tasks found"
        message="Try adjusting filters or create a new task."
      />
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((t) => (
        <TaskCard
          key={t.id}
          task={t}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
          onOpen={onOpen}
          isMutating={isMutating}
        />
      ))}
    </div>
  );
}

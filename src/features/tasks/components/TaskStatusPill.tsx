import { Badge } from "@/components/ui/Badge";
import type { TaskStatus } from "../schemas/task.schemas";

type Props = { status: TaskStatus };

export function TaskStatusPill({ status }: Props) {
  // If your Badge supports variants, map them here.
  // Otherwise this still looks good with plain Badge.
  const variant =
    status === "Completed"
      ? "success"
      : status === "In Progress"
      ? "primary"
      : status === "Review"
      ? "warning"
      : "secondary";

  return <Badge variant={variant as any}>{status}</Badge>;
}

import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { TaskPriorityEnum, TaskStatusEnum } from "../schemas/task.schemas";
import type { TasksQueryParams } from "../schemas/task.schemas";

type Props = {
  value: TasksQueryParams;
  onChange: (next: TasksQueryParams) => void;
  onCreate?: () => void;
};

export function TaskFilters({ value, onChange, onCreate }: Props) {
  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
        <Input
          placeholder="Search tasks..."
          value={value.q ?? ""}
          onChange={(e) => onChange({ ...value, q: e.target.value })}
        />

        <Select
          value={value.status ?? ""}
          onChange={(e) =>
            onChange({ ...value, status: (e.target.value || undefined) as any })
          }
        >
          <option value="">All Status</option>
          {TaskStatusEnum.options.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </Select>

        <Select
          value={value.priority ?? ""}
          onChange={(e) =>
            onChange({ ...value, priority: (e.target.value || undefined) as any })
          }
        >
          <option value="">All Priority</option>
          {TaskPriorityEnum.options.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </Select>

        <Select
          value={value.sortOrder ?? "asc"}
          onChange={(e) =>
            onChange({ ...value, sortOrder: e.target.value as "asc" | "desc" })
          }
        >
          <option value="asc">Due Date: Asc</option>
          <option value="desc">Due Date: Desc</option>
        </Select>

        <div className="flex items-center justify-end">
          {onCreate ? <Button onClick={onCreate}>+ New Task</Button> : null}
        </div>
      </div>
    </div>
  );
}

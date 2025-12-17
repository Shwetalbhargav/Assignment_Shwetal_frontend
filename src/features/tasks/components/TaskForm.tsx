// src/features/tasks/components/TaskForm.tsx
import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";

import {
  createTaskSchema,
  type CreateTaskInput,
  type Task,
  TaskPriorityEnum,
  TaskStatusEnum,
} from "../schemas/task.schemas";

type Props = {
  initial?: Task | null;
  onSubmit: (values: CreateTaskInput) => void | Promise<void>;
  isSubmitting?: boolean;
  submitLabel?: string;
};

function toDatetimeLocal(iso?: string | null) {
  if (!iso) return "";
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  const yyyy = d.getFullYear();
  const mm = pad(d.getMonth() + 1);
  const dd = pad(d.getDate());
  const hh = pad(d.getHours());
  const min = pad(d.getMinutes());
  return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
}

export function TaskForm({
  initial,
  onSubmit,
  isSubmitting,
  submitLabel = "Save",
}: Props) {
  const form = useForm<CreateTaskInput>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      title: initial?.title ?? "",
      description: initial?.description ?? "",
      dueDate: initial?.dueDate ? toDatetimeLocal(initial.dueDate) : "",
      priority: initial?.priority ?? "Medium",
      status: initial?.status ?? "To Do",
      assignedToId: initial?.assignedToId ?? null,
    },
    mode: "onChange",
  });

  useEffect(() => {
    if (!initial) return;
    form.reset({
      title: initial.title ?? "",
      description: initial.description ?? "",
      dueDate: initial.dueDate ? toDatetimeLocal(initial.dueDate) : "",
      priority: initial.priority ?? "Medium",
      status: initial.status ?? "To Do",
      assignedToId: initial.assignedToId ?? null,
    });
  }, [initial, form]);

  const { register, handleSubmit, formState } = form;

  return (
    <form
      onSubmit={handleSubmit(async (vals) => {
        // Convert datetime-local back to ISO-ish (backend can parse)
        const payload: CreateTaskInput = {
          ...vals,
          dueDate: vals.dueDate ? new Date(vals.dueDate).toISOString() : undefined,
          description: vals.description?.trim() ? vals.description : undefined,
          assignedToId: vals.assignedToId?.trim() ? vals.assignedToId : null,
        };
        await onSubmit(payload);
      })}
      className="space-y-4"
    >
      <div className="space-y-1">
        <label className="text-sm font-medium">Title</label>
        <Input placeholder="e.g., Fix dashboard filters" {...register("title")} />
        {formState.errors.title && (
          <p className="text-sm text-red-600">{formState.errors.title.message}</p>
        )}
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium">Description</label>
        <Textarea
          rows={4}
          placeholder="Add a little context..."
          {...register("description")}
        />
        {formState.errors.description && (
          <p className="text-sm text-red-600">{formState.errors.description.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div className="space-y-1">
          <label className="text-sm font-medium">Due date</label>
          <Input type="datetime-local" {...register("dueDate")} />
          {formState.errors.dueDate && (
            <p className="text-sm text-red-600">{formState.errors.dueDate.message}</p>
          )}
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium">Assignee ID</label>
          <Input placeholder="(optional) userId" {...register("assignedToId")} />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium">Priority</label>
          <Select {...register("priority")}>
            {TaskPriorityEnum.options.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </Select>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium">Status</label>
          <Select {...register("status")}>
            {TaskStatusEnum.options.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 pt-2">
        <Button
          type="submit"
          disabled={!formState.isValid || !!isSubmitting}
        >
          {isSubmitting ? "Saving..." : submitLabel}
        </Button>
      </div>
    </form>
  );
}

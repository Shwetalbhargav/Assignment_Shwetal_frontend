import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { getSocket } from "@/realtime/socket";
import { RT_EVENTS } from "@/realtime/events";
import { queryKeys } from "@/lib/queryKeys";
import type { Task } from "@/types/task";
import type { Notification } from "@/types/notification";

function patchTaskInList(list: Task[] | undefined, updated: Task) {
  if (!list) return list;
  const found = list.some((t) => t.id === updated.id);
  if (!found) return [updated, ...list];
  return list.map((t) => (t.id === updated.id ? updated : t));
}

export function useSocketSync() {
  const qc = useQueryClient();

  useEffect(() => {
    const s = getSocket();

    const onTaskUpdated = (updated: Task) => {
      qc.setQueriesData<Task[]>({ queryKey: queryKeys.tasks.all }, (old) =>
        patchTaskInList(old, updated)
      );
      qc.setQueryData(queryKeys.tasks.detail(updated.id), updated);
    };

    const onTaskCreated = (task: Task) => {
      qc.setQueriesData<Task[]>({ queryKey: queryKeys.tasks.all }, (old) =>
        patchTaskInList(old, task)
      );
    };

    const onTaskDeleted = ({ id }: { id: string }) => {
      qc.setQueriesData<Task[]>({ queryKey: queryKeys.tasks.all }, (old) =>
        old ? old.filter((t) => t.id !== id) : old
      );
      qc.removeQueries({ queryKey: queryKeys.tasks.detail(id) });
    };

    const onTaskAssigned = (payload: { task: Task; notification?: Notification }) => {
      onTaskUpdated(payload.task);

      if (payload.notification) {
        qc.setQueryData<Notification[]>(queryKeys.notifications.list(), (old) =>
          old ? [payload.notification, ...old] : [payload.notification]
        );
      } else {
        qc.invalidateQueries({ queryKey: queryKeys.notifications.list() });
      }
    };

    s.on(RT_EVENTS.TASK_UPDATED, onTaskUpdated);
    s.on(RT_EVENTS.TASK_CREATED, onTaskCreated);
    s.on(RT_EVENTS.TASK_DELETED, onTaskDeleted);
    s.on(RT_EVENTS.TASK_ASSIGNED, onTaskAssigned);

    return () => {
      s.off(RT_EVENTS.TASK_UPDATED, onTaskUpdated);
      s.off(RT_EVENTS.TASK_CREATED, onTaskCreated);
      s.off(RT_EVENTS.TASK_DELETED, onTaskDeleted);
      s.off(RT_EVENTS.TASK_ASSIGNED, onTaskAssigned);
    };
  }, [qc]);
}

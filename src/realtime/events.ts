export const RT_EVENTS = {
  CONNECT: "connect",
  DISCONNECT: "disconnect",

  TASK_UPDATED: "taskUpdated",     // payload: Task
  TASK_ASSIGNED: "taskAssigned",   // payload: { task: Task, notification?: Notification }
  TASK_CREATED: "taskCreated",     // payload: Task
  TASK_DELETED: "taskDeleted",     // payload: { id: string }
} as const;

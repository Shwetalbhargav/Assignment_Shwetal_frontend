export const queryKeys = {
  auth: {
    me: ["auth", "me"] as const,
    sessions: ["auth", "sessions"] as const,
  },

  users: {
    list: ["users", "list"] as const,
    detail: (id: string) => ["users", "detail", id] as const,
  },

  tasks: {
    list: (filters?: { status?: string; priority?: string; sort?: string }) =>
      ["tasks", "list", filters ?? {}] as const,
    detail: (id: string) => ["tasks", "detail", id] as const,
    mineAssigned: ["tasks", "mine", "assigned"] as const,
    mineCreated: ["tasks", "mine", "created"] as const,
    overdue: ["tasks", "overdue"] as const,
  },

  notifications: {
    list: ["notifications", "list"] as const,
    unreadCount: ["notifications", "unreadCount"] as const,
  },
};

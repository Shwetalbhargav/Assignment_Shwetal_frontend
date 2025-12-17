export const endpoints = {
  auth: {
    register: "/auth/register",
    login: "/auth/login",
    me: "/auth/me",
    refresh: "/auth/refresh",
    logout: "/auth/logout",
    sessions: "/auth/sessions",
    revokeSession: (sessionId: string) => `/auth/sessions/${sessionId}`,
  },

  tasks: {
    base: "/tasks",
    byId: (id: string) => `/tasks/${id}`,
    assign: (id: string) => `/tasks/${id}/assign`,
    status: (id: string) => `/tasks/${id}/status`,
  },

  notifications: {
    base: "/notifications",
    markRead: (id: string) => `/notifications/${id}/read`,
  },

  audit: {
    base: "/audit",
    byTask: (taskId: string) => `/audit/tasks/${taskId}`,
  },

  users: {
    base: "/users",
    byId: (id: string) => `/users/${id}`,
    search: "/users/hooks/search", 
  },
} as const;

import { http } from "./http";

export type Notification = {
  id: string;
  userId: string;
  type: string; // keep generic; map later to enum
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
};

export const notificationsApi = {
  listMine: async () => {
    const { data } = await http.get<{ items: Notification[] }>("/notifications");
    return data;
  },

  markRead: async (id: string) => {
    const { data } = await http.patch<{ ok: true }>(`/notifications/${id}/read`);
    return data;
  },
};

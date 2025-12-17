import { http } from "./http";
import { endpoints } from "./endpoints";

export type User = {
  id: string;
  name: string;
  email: string;
  mobileNumber?: string | null;
};

export type ListUsersParams = {
  q?: string; // search term
  page?: number;
  limit?: number;
};

export const usersApi = {
  list: async (params?: ListUsersParams) => {
    const { data } = await http.get<{ items: User[] }>(endpoints.users.base, { params });
    return data;
  },

  getById: async (id: string) => {
    const { data } = await http.get<{ user: User }>(endpoints.users.byId(id));
    return data;
  },

  // Optional: explicit search endpoint if your backend has one
  search: async (q: string) => {
    const { data } = await http.get<{ items: User[] }>(endpoints.users.base, {
      params: { q },
    });
    return data;
  },
};

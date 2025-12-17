import { http } from "./http";

export type LoginInput = { email: string; password: string };
export type RegisterInput = { name: string; email: string; password: string; mobileNumber?: string };

export type User = {
  id: string;
  name: string;
  email: string;
  mobileNumber?: string | null;
};

export const authApi = {
  register: async (input: RegisterInput) => {
    const { data } = await http.post<{ user: User }>("/auth/register", input);
    return data;
  },

  login: async (input: LoginInput) => {
    const { data } = await http.post<{ user: User }>("/auth/login", input);
    return data;
  },

  me: async () => {
    const { data } = await http.get<{ user: User }>("/auth/me");
    return data;
  },

  logout: async () => {
    const { data } = await http.post<{ ok: true }>("/auth/logout");
    return data;
  },

  refresh: async () => {
    const { data } = await http.post<{ ok: true }>("/auth/refresh");
    return data;
  },
};

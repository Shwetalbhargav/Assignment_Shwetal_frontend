export type UserRole = "USER" | "ADMIN";

export interface User {
  id: string;

  name: string;
  email: string;

  role?: UserRole;

  // optional profile bits
  avatarUrl?: string;

  createdAt?: string; // ISO
  updatedAt?: string; // ISO
}

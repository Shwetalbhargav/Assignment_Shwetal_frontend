import React, { createContext, useContext, useMemo } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { authApi } from "@/api/auth.api";
import type { AuthUser } from "./auth.types";

type AuthContextValue = {
  user: AuthUser | null;
  isBootstrapping: boolean;
  setUser: (user: AuthUser | null) => void;
  refetchMe: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const ME_QUERY_KEY = ["auth", "me"];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const qc = useQueryClient();

  const meQuery = useQuery({
    queryKey: ME_QUERY_KEY,
    queryFn: async () => {
      const res = await authApi.me(); // GET /auth/me :contentReference[oaicite:1]{index=1}
      return res.user ?? null;
    },
    staleTime: 1000 * 60 * 5,
    retry: false,
  });

  const value = useMemo<AuthContextValue>(
    () => ({
      user: meQuery.data ?? null,
      isBootstrapping: meQuery.isLoading,
      setUser: (user) => qc.setQueryData(ME_QUERY_KEY, user),
      refetchMe: async () => {
        await qc.invalidateQueries({ queryKey: ME_QUERY_KEY });
      },
    }),
    [meQuery.data, meQuery.isLoading, qc]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider />");
  return ctx;
}

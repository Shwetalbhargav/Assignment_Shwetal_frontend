import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authApi } from "@/api/auth.api";
import { useAuth } from "../AuthProvider";

export function useLogout() {
  const qc = useQueryClient();
  const { setUser } = useAuth();

  return useMutation({
    mutationFn: async () => {
      await authApi.logout(); // POST /auth/logout :contentReference[oaicite:4]{index=4}
    },
    onSuccess: async () => {
      setUser(null);
      // wipe app cache after logout (safe default)
      await qc.invalidateQueries();
    },
  });
}

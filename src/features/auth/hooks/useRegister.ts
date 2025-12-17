import { useMutation } from "@tanstack/react-query";
import { authApi, type RegisterInput } from "@/api/auth.api";
import { useAuth } from "../AuthProvider";

export function useRegister() {
  const { setUser } = useAuth();

  return useMutation({
    mutationFn: async (input: RegisterInput) => {
      const res = await authApi.register(input); // POST /auth/register :contentReference[oaicite:3]{index=3}
      return res.user;
    },
    onSuccess: (user) => setUser(user),
  });
}

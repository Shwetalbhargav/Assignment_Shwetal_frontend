import { useMutation } from "@tanstack/react-query";
import { authApi, type LoginInput } from "@/api/auth.api";
import { useAuth } from "../AuthProvider";

export function useLogin() {
  const { setUser } = useAuth();

  return useMutation({
    mutationFn: async (input: LoginInput) => {
      const res = await authApi.login(input); 
      return res.user;
    },
    onSuccess: (user) => setUser(user),
  });
}

import { useMutation } from "@tanstack/react-query"
import { loginApi } from "../api/login.api"
import { useAuthStore } from "../store/auth.store"


export const useLogin = () => {
  const setAuth = useAuthStore((s) => s.setAuth);

  const mutation = useMutation({
    mutationFn: loginApi,
    onSuccess: (res) => {

      if (!res.isAuthSuccessful) {
        throw new Error(res.errorMessage ?? "Login failed");
      }

      setAuth({
        userName: res.userName,
        fullName: res.fullName,
        refreshToken: res.refreshToken,
        accessToken: res.accessToken,
        roles: res.roles,
      });
    },
  });

  return mutation;
};
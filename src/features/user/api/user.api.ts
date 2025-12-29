import { apiClient } from "@/lib/http/apiClient"
import { CreateUserDto } from "../types"

export const userApi = {
  createUser: (payload: CreateUserDto) =>
    apiClient("/api/User/CreateUser", {
      method: "POST",
      data: JSON.stringify(payload),
    }),
}

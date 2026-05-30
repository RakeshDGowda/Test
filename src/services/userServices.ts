import apiClient from "../utils/api-client";
import type { User, CreateUserDto, NewUser } from "../types/types";

const userApi = {
  getAll: () => apiClient.get<User[]>("/users"),

  getById: (id: string) => apiClient.get<NewUser>(`/users/${id}`),

  create: (data: CreateUserDto) => apiClient.post<User>("/users", data),

  delete: (id: string) => apiClient.delete(`/users/${id}`),
};

export default userApi;

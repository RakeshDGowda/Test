import apiClient from "../utils/api-client";
import type {
  User,
  CreateUserDto,
  ScreenTimeRecord,
  CreateScreenTimeDto,
  UpdateScreenTimeDto,
  DailySummary,
} from "../types/types";

const screenTimeApi = {
  getUserRecords: (userId: string) =>
    apiClient.get<ScreenTimeRecord[]>(`/screentime/user/${userId}`),

  getDailySummary: (userId: string, date: string) =>
    apiClient.get<DailySummary>(`/screentime/user/${userId}/date/${date}`),

  getRangeSummary: (userId: string, startDate: string, endDate: string) =>
    apiClient.get<DailySummary[]>(
      `/screentime/user/${userId}/range?startDate=${startDate}&endDate=${endDate}`,
    ),

  create: (data: CreateScreenTimeDto) =>
    apiClient.post<ScreenTimeRecord>("/screentime", data),

  update: (id: number, data: UpdateScreenTimeDto) =>
    apiClient.put(`/screentime/${id}`, data),

  delete: (id: number) => apiClient.delete(`/screentime/${id}`),
};

export default screenTimeApi;

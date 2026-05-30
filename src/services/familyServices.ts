import type { FamilyDetail } from "../types/family";
import apiClient from "../utils/api-client";

const familyApi = {
  getFamilyMembers: async (): Promise<FamilyDetail[]> => {
    const res = await apiClient.get<FamilyDetail[]>(
      "/Family/GetFamiliesDetails",
    );
    return res.data;
  },
};

export default familyApi;

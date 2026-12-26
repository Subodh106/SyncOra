import { api } from "@/lib/api";

export const userApi = {
    getCurrentUser: async () => {
        const response = await api.get("/user");
        return response.data;
    }
}
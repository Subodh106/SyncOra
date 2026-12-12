import { api } from "@/lib/api";
import { loginUserType, registerUserType } from "../../domain/types/user.types";

export const authApi = {
    login: async (credentials: loginUserType) => {
        const response = await api.post("/auth/login", credentials);
        return response.data;
    },
    register: async (credentials: registerUserType) => {
        const response = await api.post("/auth/register", credentials);
        return response.data;
    },
};   
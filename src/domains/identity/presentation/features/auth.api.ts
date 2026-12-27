import { api } from "@/lib/api";
import { loginUserType, registerUserType, userResponse } from "../../domain/types/user.types";
import { apiResponseType } from "../../../../../shared/types/apiResponse.types";

export const authApi = {
    login: async (credentials: loginUserType):Promise<apiResponseType<userResponse>> => {
        const response = await api.post("/auth/login", credentials);
        return response.data;
    },
    register: async (credentials: registerUserType):Promise<apiResponseType<userResponse>> => {
        const response = await api.post("/auth/register", credentials);
        return response.data;
    }
};   
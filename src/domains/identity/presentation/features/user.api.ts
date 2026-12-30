import { api } from "@/lib/api";
import { activeUserContextType } from "../../domain/types/user.types";
import { apiResponseType } from "../../../../../shared/types/apiResponse.types";
import type { userResponse } from "../../domain/types/user.types";

export const userApi = {
    getCurrentUser: async ():Promise<apiResponseType<activeUserContextType>> => {
        const response = await api.get("/activeUser");
        return response.data;
    },
    getAllUser : async (search:string):Promise<apiResponseType<userResponse[]>>=>{
        const response = await api.get<apiResponseType<userResponse[]>>("/user", {
            params: { search },
        });
        return response.data;
    }
}
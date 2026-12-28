import { api } from "@/lib/api";
import { activeUserContextType } from "../../domain/types/user.types";
import { apiResponseType } from "../../../../../shared/types/apiResponse.types";

export const userApi = {
    getCurrentUser: async ():Promise<apiResponseType<activeUserContextType>> => {
        const response = await api.get("/activeUser");
        return response.data;
    },
    getAllUser : async (search:string)=>{
        const response = await api.get("/user",{params:search});
        return response.data;
    }
}
import { useQuery } from "@tanstack/react-query"
import { userApi } from "../features/user.api"
import { userKey } from "../query-keys/user.key"

export const useGetCurrentUser = ()=>{
    return useQuery({
        queryKey:userKey.currentUser(),
        queryFn:()=>userApi.getCurrentUser(),
        placeholderData:[]
    })
}
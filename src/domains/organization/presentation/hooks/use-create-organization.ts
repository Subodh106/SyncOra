import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { organizationApi, type OrganizationApiResponse } from "../features/organization.api";
import { organizationResponse } from "../../domain/types/organization.types";
import { toast } from "@/components/ui/toast";
import { userKey } from "@/domains/identity/presentation/query-keys/user.key";


type OrganizationAxiosError = AxiosError<{ message: string }>;

function getErrorMessage(error: unknown): string {
    if (error instanceof AxiosError && error.response?.data?.message) {
        return error.response.data.message; 
    }
    return "Something went wrong. Please try again.";
}


export function useCreateOrganization() {
  const queryClient = useQueryClient();
  return useMutation<
    OrganizationApiResponse<organizationResponse>,
    OrganizationAxiosError,
    string
  >({
    mutationFn: async(name:string)=> organizationApi.create(name) ,
    onSuccess: async ( response:OrganizationApiResponse<organizationResponse>)=>{
        toast.add({title:response.message});
        await queryClient.invalidateQueries({ queryKey: userKey.currentUser() });
    },
    onError:(error:OrganizationAxiosError)=>{
      toast.add({title:getErrorMessage(error)});
    }
  });
}



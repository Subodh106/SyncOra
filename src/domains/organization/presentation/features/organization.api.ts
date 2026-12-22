import { api } from "@/lib/api";
import { organizationResponse } from "../../domain/types/organization.types";

export type CreatedOrganization = {
  id: string;
  name: string;
  createdBy: string;
};

export type OrganizationApiResponse<T> = {
  success: boolean;
  status: number;
  message: string;
  data: T;
};

export const organizationApi = {
  create : async(name: string) =>{
    const response = await api.post<OrganizationApiResponse<organizationResponse>>(
      "/organization",
      { name },
    );
    return response.data;
  },
};

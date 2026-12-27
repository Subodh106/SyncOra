import { api } from "@/lib/api";
import type { OrganizationProject } from "@/domains/organization/presentation/types/organization-ui.types";

export type ProjectApiResponse<T = OrganizationProject> = {
  success: boolean;
  status: number;
  message: string;
  data: T;
};

export const projectApi = {
  create: async (workspaceId: string, name: string) => {
    const response = await api.post<ProjectApiResponse>("/project", {
      workspaceId,
      name,
    });
    return response.data;
  },
  delete: async (projectId: string) => {
    const response = await api.delete<ProjectApiResponse<ProjectDeletion>>(
      "/project",
      { data: { projectId } },
    );
    return response.data;
  },
};

export type ProjectDeletion = { id: string };

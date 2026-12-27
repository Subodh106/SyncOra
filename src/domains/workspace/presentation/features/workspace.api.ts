import { api } from "@/lib/api";
import type { OrganizationWorkspace } from "@/domains/organization/presentation/types/organization-ui.types";

export type WorkspaceApiResponse<T = OrganizationWorkspace> = {
  success: boolean;
  status: number;
  message: string;
  data: T;
};

export const workspaceApi = {
  create: async (organizationId: string, name: string) => {
    const response = await api.post<WorkspaceApiResponse>("/workspace", {
      organizationId,
      name,
    });
    return response.data;
  },
  delete: async (workspaceId: string) => {
    const response = await api.delete<WorkspaceApiResponse<WorkspaceDeletion>>(
      "/workspace",
      { data: { workspaceId } },
    );
    return response.data;
  },
};

export type WorkspaceDeletion = { id: string };

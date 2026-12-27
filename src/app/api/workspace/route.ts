import { createWorkspace, deleteWorkspace } from "@/domains/workspace/application/workspace.service";
import { ApiResponse } from "../../../../shared/api/api-response";
import { apiWrapper } from "../../../../shared/api/api-wrapper";
import { auth } from "../../../../shared/middleware/auth.middleware";

export const POST = apiWrapper(
  auth(async (request, auth) => {
    const { organizationId, name } = await request.json();
    const response = await createWorkspace(name, organizationId, auth);
    return new ApiResponse(201, "Workspace created successfully", response);
  }),
);

export const DELETE = apiWrapper(
  auth(async (request, auth) => {
    const { workspaceId } = await request.json();
    const response = await deleteWorkspace(workspaceId, auth);
    return new ApiResponse(200, "Workspace deleted successfully", response);
  }),
);


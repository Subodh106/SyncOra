import { createProject, deleteProject } from "@/domains/projects/application/services/project.service";
import { ApiResponse } from "../../../../shared/api/api-response";
import { apiWrapper } from "../../../../shared/api/api-wrapper";
import { auth } from "../../../../shared/middleware/auth.middleware";

export const POST = apiWrapper(
  auth(async (request, auth) => {
    const { workspaceId, name } = await request.json();
    const response = await createProject(name, workspaceId, auth);
    return new ApiResponse(201, "Project created successfully", response);
  }),
);

export const DELETE = apiWrapper(
  auth(async (request, auth) => {
    const { projectId } = await request.json();
    const response = await deleteProject(projectId, auth);
    return new ApiResponse(200, "Project deleted successfully", response);
  }),
);

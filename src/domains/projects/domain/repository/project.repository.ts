import type {
  FindProjectByNameInput,
  FindProjectOrganizationMembershipInput,
  FindProjectWorkspaceInput,
  FindProjectWorkspaceMembershipInput,
  ProjectAccessInput,
  ProjectRecord,
  ProjectMembershipRecord,
  ProjectRepositoryCreateInput,
  ProjectWithMembership,
  ProjectWorkspaceRecord,
} from "../types/project.types";

export interface ProjectRepository {
  findWorkspaceById(input: FindProjectWorkspaceInput): Promise<ProjectWorkspaceRecord | null>;
  findProjectById(id: string): Promise<ProjectRecord | null>;
  findWorkspaceMembership(
    input: FindProjectWorkspaceMembershipInput,
  ): Promise<ProjectMembershipRecord | null>;
  findProjectAccess(input: ProjectAccessInput): Promise<string | null>;
  findWorkspaceAccess(input: FindProjectWorkspaceMembershipInput): Promise<string | null>;
  findOrganizationAccess(input: FindProjectOrganizationMembershipInput): Promise<string | null>;
  findOrganizationMembership(
    input: FindProjectOrganizationMembershipInput,
  ): Promise<ProjectMembershipRecord | null>;
  findByName(input: FindProjectByNameInput): Promise<Pick<ProjectRecord, "id"> | null>;
  createWithMembership(data: ProjectRepositoryCreateInput): Promise<ProjectWithMembership>;
  deleteById(id: string): Promise<boolean>;
}

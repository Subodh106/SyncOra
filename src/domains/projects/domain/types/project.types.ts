export type ProjectRecord = {
  id: string;
  name: string;
  workspaceId: string;
};

export type ProjectMembershipRecord = {
  id: string;
};

export type ProjectAccessInput = {
  projectId: string;
  userId: string;
};

export type ProjectWorkspaceRecord = {
  id: string;
  organizationId: string;
};

export type FindProjectWorkspaceInput = {
  id: string;
};

export type FindProjectWorkspaceMembershipInput = {
  workspaceId: string;
  userId: string;
};

export type FindProjectOrganizationMembershipInput = {
  organizationId: string;
  userId: string;
};

export type FindProjectByNameInput = {
  workspaceId: string;
  name: string;
};

export type ProjectRepositoryCreateInput = {
  name: string;
  workspaceId: string;
  userId: string;
};

export type ProjectWithMembership = {
  project: ProjectRecord;
  membership: ProjectMembershipRecord;
};

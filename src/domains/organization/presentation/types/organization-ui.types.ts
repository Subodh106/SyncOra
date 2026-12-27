import { Roles } from "@/generated/prisma/enums";

export type ProjectTask = {
  title: string;
  owner: string;
  due: string;
  done?: boolean;
};

export type ProjectMeeting = {
  title: string;
  date: string;
  time: string;
  people: string;
};

export type ProjectDiscussion = {
  title: string;
  author: string;
  time: string;
  replies: number;
};

export type OrganizationProject = {
  id: string;
  name: string;
  description?: string;
  tasks?: ProjectTask[];
  meetings?: ProjectMeeting[];
  discussions?: ProjectDiscussion[];
};

export type OrganizationWorkspace = {
  id: string;
  name: string;
  projectMember?: MemberType
  projects: OrganizationProject[];
};

export type OrganizationSummary = {
  id: string;
  name: string;
  workspaceMember?: MemberType
  workspaces: OrganizationWorkspace[];
};


type MemberType = {
  id:string;
  role:Roles
}
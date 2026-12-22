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
  description: string;
  status: string;
  statusColor: string;
  tasks: ProjectTask[];
  meetings: ProjectMeeting[];
  discussions: ProjectDiscussion[];
};

export type OrganizationWorkspace = {
  id: string;
  name: string;
  description: string;
  color: string;
  projects: OrganizationProject[];
};

export type OrganizationSummary = {
  id: string;
  name: string;
  initials: string;
  color: string;
  workspaces: OrganizationWorkspace[];
};

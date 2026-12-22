import { CalendarDays, Clock3, ListTodo, MessageSquare, Sparkles, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import type { OrganizationProject, OrganizationSummary, OrganizationWorkspace } from "../types/organization-ui.types";
import { MemberAvatars } from "./member-avatars";
import {
  DiscussionSection,
  MeetingSection,
  TaskSection,
} from "./project-section-content";

export function ProjectDetail({
  organization,
  workspace,
  project,
}: {
  organization: OrganizationSummary;
  workspace: OrganizationWorkspace;
  project: OrganizationProject;
}) {
  return (
    <>
      <div className="mb-8">
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
          {organization.name} / {workspace.name}
        </p>
        <div className="flex items-start gap-3.5">
          <span className={`mt-1 grid size-11 shrink-0 place-items-center rounded-xl ${project.statusColor}`}>
            <ListTodo size={19} />
          </span>
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">{project.name}</h1>
            <p className="mt-1.5 max-w-xl text-sm leading-6 text-muted-foreground">{project.description}</p>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <Badge className={project.statusColor} variant="secondary">{project.status}</Badge>
          <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <Users size={14} /> 6 members
          </span>
          <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <Clock3 size={14} /> Updated today
          </span>
          <MemberAvatars />
        </div>
      </div>

      <Tabs className="w-full gap-5" defaultValue="tasks">
        <TabsList className="w-full justify-start overflow-x-auto overflow-y-hidden rounded-none border-b  p-0 bg-transparent">
          <TabsTrigger className="flex-none px-3" value="tasks">
            <ListTodo /> Tasks <Count>{project.tasks.length}</Count>
          </TabsTrigger>
          <TabsTrigger className="flex-none px-3" value="meetings">
            <CalendarDays /> Meetings <Count>{project.meetings.length}</Count>
          </TabsTrigger>
          <TabsTrigger className="flex-none px-3" value="discussions">
            <MessageSquare /> Discussions <Count>{project.discussions.length}</Count>
          </TabsTrigger>
        </TabsList>
        <TabsContent value="tasks"><TaskSection project={project} /></TabsContent>
        <TabsContent value="meetings"><MeetingSection project={project} /></TabsContent>
        <TabsContent value="discussions"><DiscussionSection project={project} /></TabsContent>
      </Tabs>

      <div className="mt-8 flex items-center gap-2 text-[11px] text-muted-foreground">
        <Sparkles size={13} />
        Keep your project notes, plans, and conversations together.
      </div>
    </>
  );
}

function Count({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full bg-muted px-1.5 py-0.5 text-[9px] text-muted-foreground">{children}</span>;
}

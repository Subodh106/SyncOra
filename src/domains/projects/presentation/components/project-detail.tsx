import { CalendarDays, Clock3, ListTodo, MessageSquare, Sparkles, Trash2, Users } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import type { OrganizationProject, OrganizationSummary, OrganizationWorkspace } from "@/domains/organization/presentation/types/organization-ui.types";
import { MemberAvatars } from "@/components/web/member-avatars";
import {
  DiscussionSection,
  MeetingSection,
  TaskSection,
} from "./project-section-content";
import { useDeleteProject } from "@/domains/projects/presentation/hooks/use-delete-project";
import { DeleteConfirmationDialog } from "@/components/web/delete-confirmation-dialog";

export function ProjectDetail({
  organization,
  workspace,
  project,
  onProjectDeleted,
}: {
  organization: OrganizationSummary;
  workspace: OrganizationWorkspace;
  project: OrganizationProject;
  onProjectDeleted: (projectId: string) => void;
}) {
  const [deleteOpen, setDeleteOpen] = useState(false);
  const deleteProject = useDeleteProject();

  function confirmDeleteProject() {
    deleteProject.mutate(project.id, {
      onSuccess: () => {
        onProjectDeleted(project.id);
        setDeleteOpen(false);
      },
    });
  }

  return (
    <>
      <DeleteConfirmationDialog
        isPending={deleteProject.isPending}
        onConfirm={confirmDeleteProject}
        onOpenChange={(open) => !open && !deleteProject.isPending && setDeleteOpen(false)}
        open={deleteOpen}
        resource="project"
        resourceName={project.name}
      />
      <div className="mb-8">
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
          {organization.name} / {workspace.name}
        </p>
        <div className="flex items-start justify-between gap-3.5">
          <span className={`mt-1 grid size-11 shrink-0 place-items-center rounded-xl ${project.statusColor}`}>
            <ListTodo size={19} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h1 className="text-3xl font-semibold tracking-tight">{project.name}</h1>
                <p className="mt-1.5 max-w-xl text-sm leading-6 text-muted-foreground">{project.description}</p>
              </div>
              <Button
                aria-label={`Delete project ${project.name}`}
                className="text-muted-foreground hover:text-destructive"
                onClick={() => setDeleteOpen(true)}
                size="icon-sm"
                type="button"
                variant="ghost"
              >
                <Trash2 />
              </Button>
            </div>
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
            <ListTodo /> Tasks <Count>{project.tasks?.length ?? 0}</Count>
          </TabsTrigger>
          <TabsTrigger className="flex-none px-3" value="meetings">
            <CalendarDays /> Meetings <Count>{project.meetings?.length ?? 0}</Count>
          </TabsTrigger>
          <TabsTrigger className="flex-none px-3" value="discussions">
            <MessageSquare /> Discussions <Count>{project.discussions?.length ?? 0}</Count>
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

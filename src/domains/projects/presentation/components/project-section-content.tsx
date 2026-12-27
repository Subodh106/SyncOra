import { CalendarDays, Check, Circle, Clock3, MessageSquare } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Separator } from "@/components/ui/separator";
import type { OrganizationProject } from "@/domains/organization/presentation/types/organization-ui.types";

function SectionCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="gap-0 py-0">
      <CardHeader className="border-b py-3">
        <CardTitle className="text-xs">{title}</CardTitle>
      </CardHeader>
      <CardContent className="px-0 py-0">{children}</CardContent>
    </Card>
  );
}

function EmptyList({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <Empty className="border-0 py-12">
      <EmptyHeader>
        <EmptyMedia variant="icon">{icon}</EmptyMedia>
        <EmptyTitle>{title}</EmptyTitle>
        <EmptyDescription>{description}</EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}

export function TaskSection({ project }: { project: OrganizationProject }) {
  const tasks = project.tasks ?? [];
  return (
    <SectionCard title="To do">
      {tasks.length ? (
        <div>
          {tasks.map((task, index) => (
            <div key={task.title}>
              {index > 0 && <Separator />}
              <div className="flex items-center gap-3 px-4 py-3">
                {task.done ? (
                  <Check className="text-emerald-600" size={16} />
                ) : (
                  <Circle className="text-muted-foreground" size={16} />
                )}
                <span className={`flex-1 text-xs ${task.done ? "text-muted-foreground line-through" : ""}`}>
                  {task.title}
                </span>
                <span className="hidden items-center gap-1 text-[10px] text-muted-foreground sm:flex">
                  <Clock3 size={12} /> {task.due}
                </span>
                <span className="grid size-6 place-items-center rounded-full bg-muted text-[8px] font-semibold text-muted-foreground">
                  {task.owner}
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyList icon={<Circle />} title="No tasks" description="There are no tasks in this project yet." />
      )}
    </SectionCard>
  );
}

export function MeetingSection({ project }: { project: OrganizationProject }) {
  const meetings = project.meetings ?? [];
  return (
    <SectionCard title="Upcoming meetings">
      {meetings.length ? (
        <div>
          {meetings.map((meeting, index) => (
            <div key={meeting.title}>
              {index > 0 && <Separator />}
              <div className="flex items-center gap-3 px-4 py-3.5">
                <span className="grid size-9 place-items-center rounded-lg bg-muted text-muted-foreground">
                  <CalendarDays size={16} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-medium">{meeting.title}</span>
                  <span className="mt-1 block text-[10px] text-muted-foreground">{meeting.people}</span>
                </span>
                <span className="text-right text-[10px] text-muted-foreground">
                  <span className="block font-medium text-foreground">{meeting.date}</span>
                  <span className="mt-1 block">{meeting.time}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyList icon={<CalendarDays />} title="No meetings" description="There are no meetings scheduled for this project." />
      )}
    </SectionCard>
  );
}

export function DiscussionSection({ project }: { project: OrganizationProject }) {
  const discussions = project.discussions ?? [];
  return (
    <SectionCard title="Recent discussions">
      {discussions.length ? (
        <div>
          {discussions.map((discussion, index) => (
            <div key={discussion.title}>
              {index > 0 && <Separator />}
              <div className="flex items-center gap-3 px-4 py-3.5">
                <span className="grid size-9 place-items-center rounded-lg bg-muted text-muted-foreground">
                  <MessageSquare size={16} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-medium">{discussion.title}</span>
                  <span className="mt-1 block text-[10px] text-muted-foreground">
                    {discussion.author} · {discussion.time}
                  </span>
                </span>
                <span className="text-[10px] text-muted-foreground">{discussion.replies} replies</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyList icon={<MessageSquare />} title="No discussions" description="Start a discussion to share ideas with your team." />
      )}
    </SectionCard>
  );
}

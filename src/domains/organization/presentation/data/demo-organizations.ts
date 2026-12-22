import type { OrganizationSummary } from "../types/organization-ui.types";

export const demoOrganizations: OrganizationSummary[] = [
  {
    id: "syncora",
    name: "SyncOra Studio",
    initials: "S",
    color: "bg-violet-600",
    workspaces: [
      {
        id: "product",
        name: "Product",
        description: "Shape the product, plan releases, and keep the team in sync.",
        color: "bg-blue-100 text-blue-700",
        projects: [
          {
            id: "launch",
            name: "Spring launch",
            description: "Everything we need to bring the next SyncOra release to life.",
            status: "In progress",
            statusColor: "bg-violet-100 text-violet-700",
            tasks: [
              { title: "Finalize onboarding flow", owner: "AM", due: "Today" },
              { title: "Review launch announcement", owner: "JL", due: "Tomorrow" },
              { title: "Prepare release checklist", owner: "SK", due: "Mar 28" },
            ],
            meetings: [
              { title: "Launch check-in", date: "Today", time: "10:30 AM", people: "4 people" },
              { title: "Product weekly", date: "Tomorrow", time: "2:00 PM", people: "6 people" },
            ],
            discussions: [
              { title: "Launch day checklist", author: "Jamie Lee", time: "18 min ago", replies: 4 },
              { title: "Onboarding copy review", author: "Alex Morgan", time: "Yesterday", replies: 2 },
            ],
          },
          {
            id: "research",
            name: "Customer research",
            description: "Turn customer conversations into a clearer product direction.",
            status: "Planning",
            statusColor: "bg-amber-100 text-amber-700",
            tasks: [
              { title: "Schedule customer interviews", owner: "AM", due: "Mar 27" },
              { title: "Share interview notes", owner: "SK", due: "Mar 29" },
            ],
            meetings: [
              { title: "Research synthesis", date: "Mar 27", time: "11:00 AM", people: "3 people" },
            ],
            discussions: [
              { title: "Interview questions", author: "Sam Kim", time: "2 hours ago", replies: 3 },
            ],
          },
        ],
      },
      {
        id: "design",
        name: "Design",
        description: "A shared space for thoughtful, consistent product experiences.",
        color: "bg-pink-100 text-pink-700",
        projects: [
          {
            id: "design-system",
            name: "Design system",
            description: "Build a calm, consistent foundation for every screen.",
            status: "In progress",
            statusColor: "bg-violet-100 text-violet-700",
            tasks: [
              { title: "Document button states", owner: "JL", due: "Today" },
              { title: "Review color tokens", owner: "AM", due: "Mar 28" },
            ],
            meetings: [
              { title: "Design critique", date: "Friday", time: "1:00 PM", people: "5 people" },
            ],
            discussions: [
              { title: "Spacing scale proposal", author: "Jamie Lee", time: "Yesterday", replies: 6 },
            ],
          },
        ],
      },
      {
        id: "operations",
        name: "Operations",
        description: "The rituals and details that help our team do its best work.",
        color: "bg-emerald-100 text-emerald-700",
        projects: [
          {
            id: "team-rituals",
            name: "Team rituals",
            description: "Make the little moments of working together feel effortless.",
            status: "On track",
            statusColor: "bg-emerald-100 text-emerald-700",
            tasks: [
              { title: "Draft team handbook", owner: "SK", due: "Apr 2" },
              { title: "Plan monthly show & tell", owner: "JL", due: "Apr 4" },
            ],
            meetings: [
              { title: "Team retro", date: "Friday", time: "3:30 PM", people: "8 people" },
            ],
            discussions: [
              { title: "April team day ideas", author: "Alex Morgan", time: "3 hours ago", replies: 5 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "personal",
    name: "Side projects",
    initials: "S",
    color: "bg-amber-600",
    workspaces: [
      {
        id: "ideas",
        name: "Ideas",
        description: "A home for experiments, notes, and things worth exploring.",
        color: "bg-amber-100 text-amber-700",
        projects: [
          {
            id: "reading-list",
            name: "Reading list",
            description: "Keep good ideas close and make time to learn.",
            status: "In progress",
            statusColor: "bg-violet-100 text-violet-700",
            tasks: [{ title: "Add product strategy notes", owner: "AM", due: "This week" }],
            meetings: [],
            discussions: [
              { title: "Books for the next trip", author: "Alex Morgan", time: "Monday", replies: 1 },
            ],
          },
        ],
      },
    ],
  },
];

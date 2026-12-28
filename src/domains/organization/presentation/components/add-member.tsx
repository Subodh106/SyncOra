"use client";

import { useState, type FormEvent } from "react";
import { Check, Mail, Search, UserPlus } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

type DirectoryUser = {
  id: string;
  username: string;
  email: string;
};

const applicationUsers: DirectoryUser[] = [
  { id: "user-alex", username: "alex.morgan", email: "alex.morgan@example.com" },
  { id: "user-jamie", username: "jamie.lee", email: "jamie.lee@example.com" },
  { id: "user-maya", username: "maya.chen", email: "maya.chen@example.com" },
  { id: "user-riley", username: "riley.james", email: "riley.james@example.com" },
];

type AddMemberSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  organizationName: string;
  currentUser: {
    username: string;
    email: string;
  };
};

export function AddMemberSheet({
  open,
  onOpenChange,
  organizationName,
  currentUser,
}: AddMemberSheetProps) {
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState<DirectoryUser | null>(null);
  const [pendingInvites, setPendingInvites] = useState<DirectoryUser[]>([]);
  const normalizedSearch = search.trim().toLowerCase();
  const invitedUserIds = new Set(pendingInvites.map((user) => user.id));
  const searchResults = normalizedSearch
    ? applicationUsers.filter((user) =>
        user.email.toLowerCase() !== currentUser.email.toLowerCase() &&
        !invitedUserIds.has(user.id) &&
        `${user.username} ${user.email}`.toLowerCase().includes(normalizedSearch),
      )
    : [];

  function handleInvite(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedUser) return;
    setPendingInvites((current) => [...current, selectedUser]);
    setSelectedUser(null);
    setSearch("");
  }

  return (
    <Sheet onOpenChange={onOpenChange} open={open}>
      <SheetContent
        className="w-[min(26rem,92vw)] gap-0 p-0 sm:max-w-md"
        side="right"
      >
        <SheetHeader className="border-b px-5 py-5 pr-12">
          <SheetTitle>Add people</SheetTitle>
          <SheetDescription>{organizationName}</SheetDescription>
        </SheetHeader>

        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
          <section aria-labelledby="application-users-heading">
            <div className="mb-3">
              <h3
                className="text-sm font-medium"
                id="application-users-heading"
              >
                Find people
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Search application users by username or email.
              </p>
            </div>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                autoComplete="off"
                className="pl-9"
                onChange={(event) => {
                  setSearch(event.target.value);
                  setSelectedUser(null);
                }}
                placeholder="Search username or email"
                type="search"
                value={search}
              />
            </div>
            <ul aria-live="polite" className="mt-3 space-y-1">
              {searchResults.map((user) => {
                const isSelected = selectedUser?.id === user.id;
                const initials = user.username.slice(0, 2).toUpperCase();
                return (
                  <li key={user.id}>
                    <button
                      aria-pressed={isSelected}
                      className={`flex w-full items-center gap-3 rounded-lg border p-3 text-left transition-colors ${
                        isSelected
                          ? "border-primary bg-accent"
                          : "border-transparent hover:bg-accent"
                      }`}
                      onClick={() => setSelectedUser(user)}
                      type="button"
                    >
                      <Avatar>
                        <AvatarFallback>{initials}</AvatarFallback>
                      </Avatar>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium">
                          {user.username}
                        </span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {user.email}
                        </span>
                      </span>
                      {isSelected && (
                        <Check aria-label="Selected" className="size-4 text-primary" />
                      )}
                    </button>
                  </li>
                );
              })}
              {normalizedSearch.length === 0 && (
                <li className="rounded-lg border border-dashed px-3 py-6 text-center text-sm text-muted-foreground">
                  Search by username or email to see people.
                </li>
              )}
              {normalizedSearch.length > 0 && searchResults.length === 0 && (
                <li className="rounded-lg border border-dashed px-3 py-6 text-center text-sm text-muted-foreground">
                  No users found.
                </li>
              )}
            </ul>
          </section>

          {pendingInvites.length > 0 && (
            <section aria-labelledby="pending-invitations-heading">
              <div className="mb-3 flex items-center justify-between">
                <h3
                  className="text-sm font-medium"
                  id="pending-invitations-heading"
                >
                  Pending invitations
                </h3>
                <span className="text-xs text-muted-foreground">
                  {pendingInvites.length}
                </span>
              </div>
              <ul className="space-y-2">
                {pendingInvites.map((user) => (
                  <li
                    className="flex items-center gap-3 rounded-lg border p-3"
                    key={user.id}
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground">
                      <Mail aria-hidden="true" className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm">{user.username}</span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {user.email}
                      </span>
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Pending
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <SheetFooter className="border-t bg-background p-5">
          <form className="w-full space-y-3" onSubmit={handleInvite}>
            <Button className="w-full" disabled={!selectedUser} type="submit">
              <UserPlus aria-hidden="true" />
              Invite
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              Search results and invitations are demo-only and are not saved or sent.
            </p>
          </form>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
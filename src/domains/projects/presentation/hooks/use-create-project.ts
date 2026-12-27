"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "@/components/ui/toast";
import { userKey } from "@/domains/identity/presentation/query-keys/user.key";
import { projectApi } from "../features/project.api";

export function useCreateProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ workspaceId, name }: { workspaceId: string; name: string }) =>
      projectApi.create(workspaceId, name),
    onSuccess: async (response) => {
      toast.add({ title: response.message });
      await queryClient.invalidateQueries({ queryKey: userKey.currentUser() });
    },
    onError: (error: AxiosError<{ message: string }>) =>
      toast.add({
        title: error.response?.data?.message ?? "Something went wrong. Please try again.",
      }),
  });
}

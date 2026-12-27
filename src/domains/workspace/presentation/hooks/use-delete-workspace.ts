"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "@/components/ui/toast";
import { userKey } from "@/domains/identity/presentation/query-keys/user.key";
import { workspaceApi } from "../features/workspace.api";

export function useDeleteWorkspace() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (workspaceId: string) => workspaceApi.delete(workspaceId),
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
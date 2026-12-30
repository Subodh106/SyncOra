"use client"

import { useDebounce } from "../customHooks/useDebounce";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { userApi } from "../../features/user.api";
import { userKey } from "../../query-keys/user.key";

export function useUsers(search:string|null) {
  const debouncedSearch = useDebounce(search ?? "", 300);

  const query = useQuery({
    queryKey: userKey.search(debouncedSearch),
    queryFn: () => userApi.getAllUser(debouncedSearch),
    enabled: debouncedSearch.trim().length > 0,
    placeholderData: keepPreviousData, // ← keeps old list visible while new one loads
  });

  return { ...query, debouncedSearch };
}
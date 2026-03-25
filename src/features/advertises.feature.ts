import { getAdvertises } from "@/services/advertises.service";
import { useQuery } from "@tanstack/react-query";

export const advertiseKeys = {
  all: ["advertises"] as const,
  list: () => [...advertiseKeys.all, "list"] as const,
};

export function useGetAdvertises() {
  return useQuery({
    queryKey: advertiseKeys.list(),
    queryFn: () => getAdvertises(),
    staleTime: 30_000,
    retry: 1,
  });
}

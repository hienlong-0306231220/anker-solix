import { getMenu } from "@/services/menu.service";
import { useQuery } from "@tanstack/react-query";

export const menuKeys = {
    all: ["menu"] as const,
    list: () => [...menuKeys.all, "list"] as const,
};

export function useGetMenu() {
    return useQuery({
        queryKey: menuKeys.list(),
        queryFn: () => getMenu(),
        staleTime: 30_000,
        retry: 1,
    });
}

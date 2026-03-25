import { getFooter } from "@/services/footer.service";
import { useQuery } from "@tanstack/react-query";

export const footerKey = {
    all: ["footer"] as const,
    list: () => [...footerKey.all, "list"] as const,
}

export const useGetFooter = () => {
    return useQuery({
        queryKey: footerKey.list(),
        queryFn: () => getFooter(),
        staleTime: 30_000,
        retry: 1,
    });
}
import { getListReview } from "@/services/review.service";
import { useQuery } from "@tanstack/react-query";

export const reviewKeys = {
    all: ["reviews"] as const,
    list: () => [...reviewKeys.all, "list"] as const,
};

export function useGetListReview() {
    return useQuery({
        queryKey: reviewKeys.list(),
        queryFn: () => getListReview(),
        staleTime: 30_000,
        retry: 1,
    });
}
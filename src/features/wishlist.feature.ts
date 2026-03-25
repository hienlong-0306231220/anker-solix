import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getAllWishlist, toggleWishlist } from "@/services/wishlist.service";
import { useAuthStore } from "@/stores/auth.store";

export const wishlistKeys = {
  all: ["wishlist"] as const,
  list: (page: number = 1) => [...wishlistKeys.all, "list", page] as const,
};

export function useWishlist(page: number = 1) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: wishlistKeys.list(page),
    queryFn: () => getAllWishlist(page),
    staleTime: 30_000,
    retry: 1,
    enabled: isAuthenticated,
  });
}

export function useToggleWishlist() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (slug: string) => toggleWishlist(slug),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: wishlistKeys.all });
    },
  });
}

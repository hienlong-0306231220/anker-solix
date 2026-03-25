import { useQuery } from "@tanstack/react-query";
import {
  getPromotionDetail,
  getPromotionList,
  getPromotionMeta,
  getPromotionSchema,
} from "@/services/promotion.service";

export const promotionKeys = {
  all: ["promotions"] as const,
  list: (page: number = 1) => [...promotionKeys.all, "list", page] as const,
  detail: (slug: string) => [...promotionKeys.all, "detail", slug] as const,
  meta: (slug: string) => [...promotionKeys.all, "meta", slug] as const,
  schema: (slug: string) => [...promotionKeys.all, "schema", slug] as const,
};

export function usePromotionList(page: number = 1) {
  return useQuery({
    queryKey: promotionKeys.list(page),
    queryFn: () => getPromotionList(page),
    staleTime: 30_000,
    retry: 1,
  });
}

export function usePromotionDetail(slug: string) {
  return useQuery({
    queryKey: promotionKeys.detail(slug),
    queryFn: () => getPromotionDetail(slug),
    staleTime: 30_000,
    retry: 1,
    enabled: !!slug,
  });
}

export function usePromotionMeta(slug: string) {
  return useQuery({
    queryKey: promotionKeys.meta(slug),
    queryFn: () => getPromotionMeta(slug),
    staleTime: 30_000,
    retry: 1,
    enabled: !!slug,
  });
}

export function usePromotionSchema(slug: string) {
  return useQuery({
    queryKey: promotionKeys.schema(slug),
    queryFn: () => getPromotionSchema(slug),
    staleTime: 30_000,
    retry: 1,
    enabled: !!slug,
  });
}

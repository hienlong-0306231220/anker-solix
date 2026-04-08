import { useQuery } from "@tanstack/react-query";
import {
  getOptions,
  getProduct,
  getRelatedProducts,
  getFeaturedProduct,
  searchProducts,
  getTopProducts,
  getShopProducts,
  getMetaProduct,
  getProductSchema,
  getMetaShop,
  getShopSchema,
  getProductLocation,
  getCategoryProducts,
} from "@/services/product.service";
import type { IShopFilterParams } from "@/interfaces/model/IProduct.interface";

export const productKeys = {
  all: ["products"] as const,

  search: (search: string) => [...productKeys.all, "search", search] as const,
  detail: (slug: string) => [...productKeys.all, "detail", slug] as const,
  options: (slug: string, id?: number) =>
    [...productKeys.all, "options", slug, id] as const,
  related: (slug: string) => [...productKeys.all, "related", slug] as const,
  featured: () => [...productKeys.all, "featured"] as const,
  shop: (params: IShopFilterParams) =>
    [...productKeys.all, "shop", params] as const,
  meta: (slug: string) => [...productKeys.all, "meta", slug] as const,
  schema: (slug: string) => [...productKeys.all, "schema", slug] as const,
  shopMeta: (slug: string) => [...productKeys.all, "shopMeta", slug] as const,
  shopSchema: (slug: string) =>
    [...productKeys.all, "shopSchema", slug] as const,
  location: (slug: string, location?: string) =>
    [...productKeys.all, "location", slug, location ?? "all"] as const,

  categoryProducts: (brand: string) =>
    [...productKeys.all, "category-products", brand] as const,
};

export function useGetMetaShop(slug: string) {
  return useQuery({
    queryKey: productKeys.shopMeta(slug),
    queryFn: () => getMetaShop(slug),
    enabled: slug.length > 0,
    staleTime: 30_000,
    retry: 1,
  });
}

export function useGetShopSchema(slug: string) {
  return useQuery({
    queryKey: productKeys.shopSchema(slug),
    queryFn: () => getShopSchema(slug),
    enabled: slug.length > 0,
    staleTime: 30_000,
    retry: 1,
  });
}

export function useSearchProducts(search: string) {
  const keyword = search.trim();

  return useQuery({
    queryKey: productKeys.search(keyword),
    queryFn: () => searchProducts(keyword),
    enabled: keyword.length > 0,
    staleTime: 30_000,
    retry: 1,
  });
}

export function useGetProduct(slug: string) {
  return useQuery({
    queryKey: productKeys.detail(slug),
    queryFn: () => getProduct(slug),
    enabled: slug.length > 0,
    staleTime: 30_000,
    retry: 1,
  });
}

export function useGetMetaProduct(slug: string) {
  return useQuery({
    queryKey: productKeys.meta(slug),
    queryFn: () => getMetaProduct(slug),
    enabled: slug.length > 0,
    staleTime: 30_000,
    retry: 1,
  });
}

export function useGetProductSchema(slug: string) {
  return useQuery({
    queryKey: productKeys.schema(slug),
    queryFn: () => getProductSchema(slug),
    enabled: slug.length > 0,
    staleTime: 30_000,
    retry: 1,
  });
}

export function useGetTopProduct() {
  return useQuery({
    queryKey: productKeys.detail("top"),
    queryFn: () => getTopProducts(),
    staleTime: 30_000,
    retry: 1,
  });
}

export function useGetFeaturedProduct() {
  return useQuery({
    queryKey: productKeys.featured(),
    queryFn: () => getFeaturedProduct(),
    staleTime: 30_000,
    retry: 1,
  });
}

export function useGetOptionsProduct(slug: string, id?: number) {
  return useQuery({
    queryKey: productKeys.options(slug, id),
    queryFn: () => getOptions(slug, id),
    enabled: slug.length > 0,
    staleTime: 30_000,
    retry: 1,
  });
}

export function useGetRelatedProducts(slug: string) {
  return useQuery({
    queryKey: productKeys.related(slug),
    queryFn: () => getRelatedProducts(slug),
    enabled: slug.length > 0,
    staleTime: 30_000,
    retry: 1,
  });
}

export function useShopProducts(params: IShopFilterParams) {
  return useQuery({
    queryKey: productKeys.shop(params),
    queryFn: () => getShopProducts(params),
    enabled: !!params.brand,
    staleTime: 30_000,
    retry: 1,
  });
}

export function useGetProductLocation(slug: string, locationSlug?: string) {
  return useQuery({
    queryKey: productKeys.location(slug, locationSlug),
    queryFn: () => getProductLocation(slug, locationSlug),
    enabled: !!slug,
    staleTime: 30_000,
    retry: 1,
  });
}

export function useGetCategoryProducts(brand: string) {
  return useQuery({
    queryKey: productKeys.categoryProducts(brand),
    queryFn: async () => {
      const res = await getCategoryProducts(brand);

      if (Array.isArray(res?.data)) return res.data;

      return [];
    },
    enabled: !!brand,
    staleTime: 30_000,
    retry: 1,
  });
}
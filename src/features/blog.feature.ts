import { useQuery } from "@tanstack/react-query";
import {
    getBlogDetail,
    getBlogList,
    getBlogCategories,
    getBlogsByCategory,
    getMetaBlogDetail,
    getRecentBlogs,
    getRelatedBlogs,
    getSchemaBlogDetail,
} from "@/services/blog.service";

/**
 * Query keys for blog-related queries
 */
export const blogKeys = {
    all: ["blogs"] as const,
    list: (page: number = 1) => [...blogKeys.all, "list", page] as const,
    detail: (slug: string) => [...blogKeys.all, "detail", slug] as const,
    recent: (limit: number = 5) => [...blogKeys.all, "recent", limit] as const,
    related: (slug: string) => [...blogKeys.all, "related", slug] as const,
    meta: (slug: string) => [...blogKeys.all, "meta", slug] as const,
    schema: (slug: string) => [...blogKeys.all, "schema", slug] as const,
    categories: () => [...blogKeys.all, "categories"] as const,
    byCategory: (category: string, page: number) => [...blogKeys.all, "category", category, page] as const,
};

/**
 * Hook to fetch blog categories
 */
export function useBlogCategories() {
    return useQuery({
        queryKey: blogKeys.categories(),
        queryFn: () => getBlogCategories(),
        staleTime: 30_000,
        retry: 1,
    });
}

/**
 * Hook to fetch blogs by category
 */
export function useBlogsByCategory(category: string, page: number = 1) {
    return useQuery({
        queryKey: blogKeys.byCategory(category, page),
        queryFn: () => getBlogsByCategory(category, page),
        staleTime: 30_000,
        retry: 1,
        enabled: !!category,
    });
}

/**
 * Hook to fetch paginated blog list
 */
export function useBlogList(page: number = 1) {
    return useQuery({
        queryKey: blogKeys.list(page),
        queryFn: () => getBlogList(page),
        staleTime: 30_000,
        retry: 1,
    });
}

/**
 * Hook to fetch blog detail by slug
 */
export function useBlogDetail(slug: string) {
    return useQuery({
        queryKey: blogKeys.detail(slug),
        queryFn: () => getBlogDetail(slug),
        staleTime: 30_000,
        retry: 1,
        enabled: !!slug,
    });
}
export function useBlogMeta(slug: string) {
    return useQuery({
        queryKey: blogKeys.meta(slug),
        queryFn: () => getMetaBlogDetail(slug),
        staleTime: 30_000,
        retry: 1,
        enabled: !!slug,
    });
}

/**
 * Hook to fetch blog schema JSON-LD data
 * - Used for SEO structured data in blog detail page
 */
export function useBlogSchema(slug: string) {
    return useQuery({
        queryKey: blogKeys.schema(slug),
        queryFn: () => getSchemaBlogDetail(slug),
        staleTime: 30_000,
        retry: 1,
        enabled: !!slug,
    });
}

/**
 * Hook to fetch recent blog posts
 * - Used in news page sidebar
 * - Returns 5 most recent posts by default
 */
export function useRecentBlogs(limit: number = 5) {
    return useQuery({
        queryKey: blogKeys.recent(limit),
        queryFn: () => getRecentBlogs(limit),
        staleTime: 60_000, // Cache for 1 minute
        retry: 1,
    });
}

/**
 * Hook to fetch related blog posts
 * - Used in blog detail page sidebar
 * - Returns related posts based on current blog slug
 */
export function useRelatedBlogs(slug: string) {
    return useQuery({
        queryKey: blogKeys.related(slug),
        queryFn: () => getRelatedBlogs(slug),
        staleTime: 60_000, // Cache for 1 minute
        retry: 1,
        enabled: !!slug, // Only fetch when slug is provided
    });
}

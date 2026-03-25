import { useQuery } from "@tanstack/react-query";
import { getBrand, getCategory } from "@/services/brand.service";

export const brandKeys = {
    all: ["brands"] as const,

    /** Query key cho danh sách tất cả brands */
    list: () => [...brandKeys.all, "list"] as const,

    /** Query key cho chi tiết brand theo slug */
    detail: (slug: string) => [...brandKeys.all, "detail", slug] as const,

    /** Query key cho categories của một brand */
    categories: (brand: string) => [...brandKeys.all, "categories", brand] as const,
};

export const useBrand = () => {
    return useQuery({
        queryKey: brandKeys.list(),
        queryFn: getBrand,
        staleTime: 30_000,
        retry: 1,
    });
};

export const useCategory = (brand: string) => {
    return useQuery({
        queryKey: brandKeys.categories(brand),
        queryFn: () => getCategory(brand),
        staleTime: 30_000,
        retry: 1,
        // Chỉ fetch khi brand có giá trị
        enabled: !!brand,
    });
};
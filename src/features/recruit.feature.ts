import { useQuery, useMutation } from "@tanstack/react-query";
import { IRecruitFilter } from "@/interfaces/model/IRecruit.interface";
import { getAllRecruitments, getRecruitDetail, getRelatedRecruits, postApplyRecruitment } from "@/services/recruit.service";

export const recruitKeys = {
    all: ["recruit"] as const,
    list: (params?: { search?: string; page?: number; limit?: number }) =>
        [...recruitKeys.all, "list", params] as const,
    detail: (slug: string) => [...recruitKeys.all, "detail", slug] as const,
    related: (slug: string) => [...recruitKeys.all, "related", slug] as const,
};

export const useGetAllRecruitments = (params: IRecruitFilter) => {
    return useQuery({
        queryKey: recruitKeys.list(params),
        queryFn: () => getAllRecruitments(params),
    });
};

export const useGetRecruitDetail = (slug: string) => {
    return useQuery({
        queryKey: recruitKeys.detail(slug),
        queryFn: () => getRecruitDetail(slug),
        enabled: !!slug,
    });
};

export const useGetRelatedRecruits = (slug: string) => {
    return useQuery({
        queryKey: recruitKeys.related(slug),
        queryFn: () => getRelatedRecruits(slug),
        enabled: !!slug,
    });
};

export const usePostApplyRecruit = () => {
    return useMutation({
        mutationFn: postApplyRecruitment,
    });
};

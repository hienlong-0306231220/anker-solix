import { useQuery } from "@tanstack/react-query";
import { getPolicy, getPolicyDetail, getMetaPolicy, getPolicySchema } from "@/services/policy.service";

export const policyKeys = {
    all: ["policy"] as const,
    list: () => [...policyKeys.all, "list"] as const,
    detail: (slug: string) => [...policyKeys.all, "detail", slug] as const,
    meta: (slug: string) => [...policyKeys.all, "meta", slug] as const,
    schema: (slug: string) => [...policyKeys.all, "schema", slug] as const,
}

export const useGetPolicy = () => {
    return useQuery({
        queryKey: policyKeys.list(),
        queryFn: () => getPolicy(),
        staleTime: 30_000,
        retry: 1,
    });
}

export const useGetPolicyDetail = (slug: string) => {
    return useQuery({
        queryKey: policyKeys.detail(slug),
        queryFn: () => getPolicyDetail(slug),
        staleTime: 30_000,
        retry: 1,
        enabled: !!slug,
    });
}

export const useGetMetaPolicy = (slug: string) => {
    return useQuery({
        queryKey: policyKeys.meta(slug),
        queryFn: () => getMetaPolicy(slug),
        staleTime: 30_000,
        retry: 1,
        enabled: !!slug,
    });
}

export const useGetPolicySchema = (slug: string) => {
    return useQuery({
        queryKey: policyKeys.schema(slug),
        queryFn: () => getPolicySchema(slug),
        staleTime: 30_000,
        retry: 1,
        enabled: !!slug,
    });
}
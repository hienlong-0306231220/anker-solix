import { useQuery } from "@tanstack/react-query";
import { getProperties } from "@/services/properties.service";

export const propertiesKeys = {
  all: ["properties"] as const,

  getProperty: (slug: string) =>
    [...propertiesKeys.all, "getProperty", slug] as const,
};

export function useGetProperty(slug: string) {
  return useQuery({
    queryKey: propertiesKeys.getProperty(slug),
    queryFn: () => getProperties(slug),
    enabled: slug.length > 0,
    staleTime: 30_000,
    retry: 1,
  });
}

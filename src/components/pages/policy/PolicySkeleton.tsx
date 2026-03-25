import { Skeleton } from "@/components/ui/skeleton";

export const PolicyTabsSkeleton = () => {
    return (
        <div className="flex flex-wrap gap-2 mb-6">
            {[1, 2, 3, 4, 5].map((item) => (
                <Skeleton key={item} className="h-10 w-32 rounded-md" />
            ))}
        </div>
    );
};

export const PolicyDetailSkeleton = () => {
    return (
        <div className="space-y-4">
            <Skeleton className="h-8 w-1/2 mx-auto" />
            <div className="space-y-2 mt-8">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
            </div>
        </div>
    );
};

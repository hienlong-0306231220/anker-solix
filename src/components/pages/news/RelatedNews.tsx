/**
 * RelatedNews Component
 * - Displays related blog posts in sidebar
 * - Fetches data from API using useRelatedBlogs hook
 * - Used on blog detail page
 */
import { Link } from "react-router-dom";
import SidebarWidget from "@/components/pages/news/SidebarWidget";
import { useRelatedBlogs } from "@/features/blog.feature";
import { Skeleton } from "@/components/ui/skeleton";

interface RelatedNewsProps {
    slug: string; // Current blog slug to fetch related posts
}

export default function RelatedNews({ slug }: RelatedNewsProps) {
    // Fetch related blog posts based on current slug
    const { data, isLoading, isError } = useRelatedBlogs(slug);

    // Loading state
    if (isLoading) {
        return (
            <SidebarWidget title="BÀI VIẾT LIÊN QUAN">
                <div className="flex flex-col gap-4">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="flex gap-3">
                            <Skeleton className="w-20 h-20 rounded" />
                            <div className="flex flex-col justify-center flex-1 gap-2">
                                <Skeleton className="h-3 w-20" />
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-3/4" />
                            </div>
                        </div>
                    ))}
                </div>
            </SidebarWidget>
        );
    }

    // Error state or no data
    if (isError || !data?.data || data.data.length === 0) {
        return (
            <SidebarWidget title="BÀI VIẾT LIÊN QUAN">
                <p className="text-sm text-gray-500">
                    Không có bài viết liên quan.
                </p>
            </SidebarWidget>
        );
    }

    const posts = data.data;

    return (
        <SidebarWidget title="BÀI VIẾT LIÊN QUAN">
            <div className="flex flex-col gap-4">
                {posts.map((post) => (
                    <div key={post.id} className="flex gap-3 group">
                        <Link
                            to={`/tin-tuc/${post.slug}`}
                            className="shrink-0 w-20 h-20 rounded overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            aria-hidden="true"
                            tabIndex={-1}
                        >
                            <img
                                src={post.picture}
                                alt={post.title}
                                width={80}
                                height={80}
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                            />
                        </Link>
                        <div className="flex flex-col justify-center">
                            <span className="text-xs text-gray-500">{post.createdAt}</span>
                            <h4 className="text-sm font-semibold text-[#333] line-clamp-2 leading-snug group-hover:text-primary transition-colors mt-2">
                                <Link
                                    to={`/tin-tuc/${post.slug}`}
                                    className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                                >
                                    {post.title}
                                </Link>
                            </h4>
                        </div>
                    </div>
                ))}
            </div>
        </SidebarWidget>
    );
}

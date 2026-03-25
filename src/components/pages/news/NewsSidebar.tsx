/**
 * NewsSidebar Component
 * - Displays sidebar for news pages
 * - Shows RecentNews on news list page
 * - Shows RelatedNews on blog detail page (when currentSlug is provided)
 */
import RecentNews from "@/components/pages/news/RecentNews";
import RelatedNews from "@/components/pages/news/RelatedNews";
import NewsCateList from "@/components/pages/news/NewsCateList";

interface NewsSidebarProps {
  currentSlug?: string; // If provided, shows related posts instead of recent
}

export default function NewsSidebar({ currentSlug }: NewsSidebarProps) {
  return (
    <aside className="w-full">
      <div className="sticky top-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-8 items-start">
        <NewsCateList />
        {currentSlug ? (
          // Blog detail page - show related posts
          <RelatedNews slug={currentSlug} />
        ) : (
          // News list page - show recent posts
          <RecentNews />
        )}
      </div>
    </aside>
  );
}

/**
 * NewsDetailPage Component
 * - Displays single blog post detail
 * - Sidebar shows related posts based on current slug
 */
import { useParams } from "react-router-dom";
import { Calendar, User, Tag } from "lucide-react";
import NewsSidebar from "@/components/pages/news/NewsSidebar";
import Post from "@/components/common/Post";
import Breadcrumb from "@/components/common/Breadcrumb";
import NotFound from "@/components/common/NotFound";
import SeoMeta from "@/components/common/SeoMeta";
import { useBlogDetail, useBlogMeta, useBlogSchema } from "@/features/blog.feature";
import { getValidData } from "@/lib/common.until";
import { buildSeo } from "@/lib/seo";
import PageLoader from "@/components/common/PageLoader";


export default function NewsDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data, isLoading, isError } = useBlogDetail(slug || "");
  const { data: metaData } = useBlogMeta(slug || "");
  const { data: schemaData } = useBlogSchema(slug || "");

  const blogData = getValidData(data);
  const meta = getValidData(metaData);
  const schemaRaw = getValidData(schemaData);


  // Loading state
  if (isLoading) {
    return (
      <PageLoader />
    );
  }

  // Error state or not found
  if (isError || !blogData?.blog) {
    return <NotFound code={data?.error_code} message={data?.message} />;
  }

  const blog = blogData.blog;
  const breadcrumb = blogData.breadcrumb || [];
  const seo = buildSeo({
    meta,
    defaults: {
      title: blog.title,
      description: "",
      canonical: typeof window !== "undefined" ? window.location.href : "",
      image: blog.picture,
    },
    ogType: "article",
  });

  // Build schema array for JSON-LD structured data
  const schema = schemaRaw
    ? [schemaRaw.newsArticle, schemaRaw.breadcrumb]
    : undefined;

  return (
    <div className="container bg-white py-12 max-w-7xl p-4 mx-auto md:my-5">
      <SeoMeta {...seo} jsonLd={schema} />

      {/* Breadcrumb */}
      <Breadcrumb items={breadcrumb} className="mb-6" />

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main Content - 3/4 width */}
        <div className="w-full lg:w-3/4">
          <div className="bg-white">
            {/* Blog Header */}
            <header className="mb-8">
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                {blog.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-6">
                <span className="flex items-center gap-1">
                  <Calendar size={16} />
                  {blog.createdAt}
                </span>
                <span className="flex items-center gap-1">
                  <User size={16} />
                  {blog.author}
                </span>
                <span className="flex items-center gap-1 text-primary">
                  <Tag size={16} />
                  {blog.categoryName}
                </span>
              </div>
            </header>

            {/* Blog Content */}
            <Post data={blog.content} />
          </div>
        </div>

        {/* Sidebar - 1/4 width - Shows related posts */}
        <div className="w-full lg:w-1/4">
          <NewsSidebar currentSlug={slug} />
        </div>
      </div>
    </div>
  );
}

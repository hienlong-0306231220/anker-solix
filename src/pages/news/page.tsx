/**
 * NewsPage Component
 * - Displays paginated list of blog posts
 * - Uses URL search params to sync page state with URL
 * - Sidebar shows recent posts
 */
import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import CardNews from "@/components/pages/news/CardNews";
import CardSidebar from "@/components/pages/news/NewsSidebar";
import Pagination from "@/components/common/Pagination";
import { useBlogsByCategory } from "@/features/blog.feature";
import { buildSeo } from "@/lib/seo";
import SeoMeta from "@/components/common/SeoMeta";

function NewsPage() {
  const title =
    "Smart Connection - Tin tức";
  const description =
    "SMC (Smart Connection) cung cấp giải pháp Smart Home & IoT chính hãng, tư vấn triển khai trọn gói, bảo hành rõ ràng và giá trị bền vững cho gia đình, doanh nghiệp.";
  const siteUrl = "https://smartconnection.com.vn";
  const canonical = `${siteUrl}/`;
  const ogImage = `${siteUrl}/images/logo.png`;
  const geoPosition = "10.7746;106.7030";
  const seo = buildSeo({
    defaults: {
      title,
      description,
      canonical,
      keywords:
        "Smart Connection, SMC, Smart Home, IoT, nhà thông minh, thiết bị thông minh, giải pháp nhà thông minh",
      image: ogImage,
    },
    siteName: "Smart Connection",
    extraMeta: [
      { name: "geo.region", content: "VN-SG" },
      { name: "geo.placename", content: "Quận 1, TP. Hồ Chí Minh" },
      { name: "geo.position", content: geoPosition },
      { name: "ICBM", content: geoPosition },
    ],
  });



  // Use URL search params to sync page with URL
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;
  const categorySlug = searchParams.get("danh-muc");

  // Conditional fetching based on category existence
  /*
  const {
    data: allBlogsData,
    isLoading: isLoadingAll,
    isError: isErrorAll
  } = useBlogList(currentPage);
  */

  const {
    data: categoryBlogsData,
    isLoading: isLoadingCategory,
    isError: isErrorCategory
  } = useBlogsByCategory(categorySlug || "", currentPage);

  // Determine active data source
  /*
  const activeData = categorySlug ? categoryBlogsData : allBlogsData;
  const isLoading = categorySlug ? isLoadingCategory : isLoadingAll;
  const isError = categorySlug ? isErrorCategory : isErrorAll;
  */
  const activeData = categoryBlogsData;
  const isLoading = isLoadingCategory;
  const isError = isErrorCategory;

  // Handle page change - update URL params
  const handlePageChange = useCallback(
    (page: number) => {
      const newParams = new URLSearchParams(searchParams);
      newParams.set("page", page.toString());
      setSearchParams(newParams);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [searchParams, setSearchParams]
  );

  const blogs = activeData?.data?.items || [];

  const meta = activeData?.data?.meta;

  return (
    <div>
      <SeoMeta {...seo} />
      <div className="container bg-white py-12 max-w-7xl p-4 mx-auto md:my-5">
        <div className="mx-auto">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Main Content */}
            <div className="lg:w-3/4">
              {/* Loading State */}
              {isLoading && (
                <div className="flex justify-center items-center min-h-[400px]">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                </div>
              )}

              {/* Error State */}
              {isError && (
                <div className="flex justify-center items-center min-h-[400px]">
                  <p className="text-red-500">Không tìm thấy bài viết.</p>
                </div>
              )}

              {/* Blog Grid */}
              {!isLoading && !isError && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {blogs.map((post) => (
                      <CardNews key={post.id} blog={post} />
                    ))}
                  </div>

                  {/* Empty State */}
                  {blogs.length === 0 && (
                    <div className="flex justify-center items-center min-h-[400px]">
                      <p className="text-text_primary">Chưa có bài viết nào.</p>
                    </div>
                  )}

                  {/* Pagination */}
                  {meta && meta.lastPage > 1 && (
                    <Pagination
                      currentPage={meta.currentPage}
                      lastPage={meta.lastPage}
                      onPageChange={handlePageChange}
                    />
                  )}
                </>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:w-1/4">
              <CardSidebar />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewsPage;

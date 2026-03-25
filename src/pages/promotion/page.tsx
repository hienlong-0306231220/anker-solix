import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import PromotionCard from "@/components/pages/promotion/PromotionCard";
import Pagination from "@/components/common/Pagination";
import { usePromotionList } from "@/features/promotion.feature";
import { buildSeo } from "@/lib/seo";
import SeoMeta from "@/components/common/SeoMeta";

function PromotionPage() {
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

  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;

  const { data, isLoading, isError } = usePromotionList(currentPage);

  const promotions = data?.data?.items || [];
  const meta = data?.data?.meta;

  const handlePageChange = useCallback(
    (page: number) => {
      const newParams = new URLSearchParams(searchParams);
      newParams.set("page", page.toString());
      setSearchParams(newParams);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [searchParams, setSearchParams]
  );

  return (
    <div>
      <SeoMeta {...seo} />
      <div className="container bg-white py-12 max-w-7xl p-4 mx-auto md:my-5">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text_primary">Khuyến mãi</h1>
          <p className="mt-2 text-sm text-text_primary">
            Cập nhật các chương trình ưu đãi mới nhất.
          </p>
        </div>

        {isLoading && (
          <div className="flex justify-center items-center min-h-[400px]">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        )}

        {isError && (
          <div className="flex justify-center items-center min-h-[400px]">
            <p className="text-red-500">Không tải được dữ liệu khuyến mãi.</p>
          </div>
        )}

        {!isLoading && !isError && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {promotions.map((item) => (
                <PromotionCard key={item.id} data={item} />
              ))}
            </div>

            {promotions.length === 0 && (
              <div className="flex justify-center items-center min-h-[300px]">
                <p className="text-text_primary">Chưa có khuyến mãi nào.</p>
              </div>
            )}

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
    </div>

  );
}

export default PromotionPage;

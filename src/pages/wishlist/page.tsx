import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import CardProduct from "@/components/common/CardProduct";
import Pagination from "@/components/common/Pagination";
import { useWishlist } from "@/features/wishlist.feature";
import { getValidData } from "@/lib/common.until";
import { buildSeo } from "@/lib/seo";
import SeoMeta from "@/components/common/SeoMeta";

export default function WishlistPage() {
  const title =
    "Smart Connection - Sản phẩm yêu thích";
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

  const { data, isLoading, isFetching, isError, error } =
    useWishlist(currentPage);

  const responseData = getValidData(data);
  const items = useMemo(() => responseData?.items ?? [], [responseData]);
  const meta = responseData?.meta;
  const total = responseData?.total ?? items.length;

  const products = useMemo(
    () => items.map((item) => item.product).filter(Boolean),
    [items],
  );

  const handlePageChange = useCallback(
    (page: number) => {
      const newParams = new URLSearchParams(searchParams);
      if (page > 1) {
        newParams.set("page", page.toString());
      } else {
        newParams.delete("page");
      }
      setSearchParams(newParams);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [searchParams, setSearchParams],
  );

  return (
    <div className="container bg-white py-12 max-w-7xl p-4 mx-auto md:my-5">
      <SeoMeta {...seo} />
      <div className="flex flex-col gap-2 mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">
          Sản phẩm yêu thích
        </h1>
        <p className="text-sm text-gray-500">Tổng cộng {total} sản phẩm</p>
      </div>

      {isLoading && (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
        </div>
      )}

      {isError && (
        <div className="flex justify-center items-center py-12">
          <p className="text-red-500">
            {(error as Error)?.message || "Không tải được danh sách yêu thích."}
          </p>
        </div>
      )}

      {!isLoading && !isError && (
        <>
          {isFetching && (
            <div className="text-center text-sm text-gray-500 py-2">
              Đang cập nhật...
            </div>
          )}

          {products.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              Chưa có sản phẩm yêu thích.
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map((product) => (
                  <CardProduct key={product.id} product={product} />
                ))}
              </div>

              {meta && meta.lastPage > 1 && (
                <Pagination
                  currentPage={meta.currentPage}
                  lastPage={meta.lastPage}
                  onPageChange={handlePageChange}
                />
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}

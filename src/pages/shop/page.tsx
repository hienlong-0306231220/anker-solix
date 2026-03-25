import { useState, useMemo, useCallback } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import ShopSidebar from "@/components/pages/product/ShopSidebar";
import ShopToolbar from "@/components/pages/product/ShopToolbar";
import CardProduct from "@/components/common/CardProduct";
import Pagination from "@/components/common/Pagination";
import { useCategory } from "@/features/brand.feature";
import { useShopProducts, useGetMetaShop, useGetShopSchema } from "@/features/product.feature";
import type { IShopFilterParams } from "@/interfaces/model/IProduct.interface";
import { cn } from "@/lib/utils";
import SeoMeta from "@/components/common/SeoMeta";
import { getValidData } from "@/lib/common.until";
import { buildSeo } from "@/lib/seo";

const ShopPage: React.FC = () => {
  // Lấy brand, slug từ URL path (ví dụ: /bo-suu-tap/ecoflow => brand = "ecoflow")
  const { brand } = useParams<{ brand: string }>();

  // Lấy và set query params từ URL
  const [searchParams, setSearchParams] = useSearchParams();

  const brandKey = brand ?? "";
  // Gọi API lấy danh mục theo brand
  const { data: categoryData, isLoading: isCategoryLoading } = useCategory(brandKey);


  // Hooks for Meta and Schema
  const { data: metaData } = useGetMetaShop(brandKey);
  const { data: schemaData } = useGetShopSchema(brandKey);

  // Helper to safely get data
  const { seo, schema } = useMemo(() => {
    const meta = getValidData(metaData);
    const schemaRaw = getValidData(schemaData);


    // Construct Custom Robots Meta string from boolean values
    const robotsContent = meta?.robots
      ? [
        meta.robots.index ? "index" : "noindex",
        meta.robots.follow ? "follow" : "nofollow",
      ].join(", ")
      : undefined;

    const seoConfig = buildSeo({
      meta,
      defaults: {
        title: meta?.title || "Cửa hàng",
        description: meta?.description || "Danh sách sản phẩm",
        canonical: typeof window !== "undefined" ? window.location.href : "",
      },
      ogType: "website",
      // Pass custom robots to extraMeta since buildSeo doesn't handle structured robots object
      extraMeta: robotsContent
        ? [{ name: "robots", content: robotsContent }]
        : undefined,
    });

    const schemaConfig = schemaRaw
      ? [schemaRaw.collectionPage, schemaRaw.breadcrumb]
      : undefined;

    return { seo: seoConfig, schema: schemaConfig };
  }, [metaData, schemaData]);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDesktopSidebarVisible, setIsDesktopSidebarVisible] = useState(true);

  // Stable callbacks to prevent re-renders
  const handleCloseSidebar = useCallback(() => setIsSidebarOpen(false), []);
  const handleOpenMobileSidebar = useCallback(() => setIsSidebarOpen(true), []);
  const handleToggleDesktopSidebar = useCallback(
    () => setIsDesktopSidebarVisible((prev) => !prev),
    []
  );

  // Tạo filter params từ URL search params (bao gồm page)
  const filterParams: IShopFilterParams = useMemo(
    () => ({
      brand: brand || "",
      keyword: searchParams.get("keyword") || undefined,
      category: searchParams.get("category") || undefined,
      min_price: searchParams.get("min_price")
        ? Number(searchParams.get("min_price"))
        : undefined,
      max_price: searchParams.get("max_price")
        ? Number(searchParams.get("max_price"))
        : undefined,
      sort_by:
        (searchParams.get("sort_by") as "price_asc" | "price_desc") || undefined,
      page: searchParams.get("page") ? Number(searchParams.get("page")) : 1,
    }),
    [brand, searchParams]
  );

  // Gọi API với filter params
  const {
    data: productsData,
    isLoading: isProductsLoading,
    isFetching,
  } = useShopProducts(filterParams);

  // Hàm cập nhật filter - tự động sync lên URL
  const updateFilters = useCallback(
    (updates: Partial<IShopFilterParams>) => {
      setSearchParams((prev) => {
        const newParams = new URLSearchParams(prev);

        Object.entries(updates).forEach(([key, value]) => {
          // Brand từ path, không đặt vào query params
          if (key === "brand") return;

          if (value === undefined || value === "" || value === null) {
            newParams.delete(key);
          } else {
            newParams.set(key, String(value));
          }
        });

        // Reset về trang 1 khi thay đổi filter (trừ khi đang thay đổi page)
        if (!("page" in updates)) {
          newParams.delete("page");
        }

        return newParams;
      });
    },
    [setSearchParams]
  );

  // Hàm reset tất cả filters
  const resetFilters = useCallback(() => {
    setSearchParams(new URLSearchParams());
  }, [setSearchParams]);

  // Hàm thay đổi trang
  const handlePageChange = useCallback(
    (page: number) => {
      updateFilters({ page: page > 1 ? page : undefined });
      // Scroll lên đầu trang
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [updateFilters]
  );

  // Lấy products và pagination từ API response
  const products = productsData?.data?.items || [];
  const pagination = productsData?.data?.pagination;

  // Kiểm tra xem có filter nào đang active không
  const hasActiveFilter =
    !!filterParams.keyword ||
    !!filterParams.category ||
    !!filterParams.min_price ||
    !!filterParams.max_price ||
    !!filterParams.sort_by;

  return (
    <div className="container bg-white py-12 max-w-7xl p-4 mx-auto md:my-5">
      <SeoMeta {...seo} jsonLd={schema} />
      {/* Mobile Sidebar */}
      <ShopSidebar
        isOpen={isSidebarOpen}
        onClose={handleCloseSidebar}
        isMobile={true}
        categories={categoryData?.data}
        isLoading={isCategoryLoading}
        currentFilters={filterParams}
        onFilterChange={updateFilters}
        onResetFilters={resetFilters}
      />

      <div className="w-full">
        <ShopToolbar
          onToggleMobileSidebar={handleOpenMobileSidebar}
          isDesktopSidebarVisible={isDesktopSidebarVisible}
          onToggleDesktopSidebar={handleToggleDesktopSidebar}
          hasActiveFilter={hasActiveFilter}
          resultCount={pagination?.total ?? products.length}
          currentFilters={filterParams}
          onFilterChange={updateFilters}
        />
      </div>
      <div className="flex flex-col md:flex-row gap-8">
        {/* Desktop Sidebar */}
        {isDesktopSidebarVisible && (
          <div className="hidden md:block w-1/4">
            <ShopSidebar
              categories={categoryData?.data}
              isLoading={isCategoryLoading}
              currentFilters={filterParams}
              onFilterChange={updateFilters}
              onResetFilters={resetFilters}
            />
          </div>
        )}

        {/* Main Content - Full width when sidebar is hidden */}
        <div
          className={cn(
            "w-full flex-1",
            isDesktopSidebarVisible ? "md:w-3/4" : "md:w-full"
          )}
        >
          {/* Loading state */}
          {isProductsLoading && (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          )}

          {/* Fetching indicator (khi có data cũ đang refetch) */}
          {!isProductsLoading && isFetching && (
            <div className="text-center text-sm text-gray-500 py-2">
              Đang cập nhật...
            </div>
          )}

          {/* Empty state */}
          {!isProductsLoading && products.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              Không tìm thấy sản phẩm nào
            </div>
          )}

          {/* Product Grid - 2 cols on Mobile/Tablet, 3 cols on Desktop */}
          {!isProductsLoading && products.length > 0 && (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map((product) => (
                  <CardProduct key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              {pagination && pagination.lastPage > 1 && (
                <Pagination
                  currentPage={pagination.currentPage}
                  lastPage={pagination.lastPage}
                  onPageChange={handlePageChange}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShopPage;

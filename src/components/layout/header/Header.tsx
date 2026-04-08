import { useMemo, useState, useCallback, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { X, ChevronDown, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useHeaderScrollMotion } from "@/hooks/useHeaderScrollMotion";

import { useGetMenu } from "@/features/menu.feature";
import { HeaderInner } from "@/components/layout/header/HeaderInner";
import BrandStrip from "@/components/layout/header/BrandStrip";
import PromoStrip from "@/components/layout/header/PromoStrip";
import { fetcher } from "@/helpers/fetcher.helper";

interface IMenuChild {
  id: number;
  label?: string;
  title?: string;
  isLink?: boolean;
  link?: string;
  friendly_url?: string;
  slug?: string;
  url?: string;
}

interface IMenuItem {
  id: number;
  label?: string;
  isLink?: boolean;
  link?: string;
  children?: IMenuChild[];
}

interface IMenuProduct {
  id: number;
  name: string;
  picture?: string | null;
  url?: string | null;
  priceBase: number;
  marketPrice: number;
}

interface IMenuCategory {
  id: number;
  title: string;
  url?: string | null;
  products: IMenuProduct[];
}

function normalizeVietnameseText(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function isDistributorMenuItem(item: any) {
  const label = normalizeVietnameseText(String(item?.label || ""));
  return (
    label.includes("hang phan phoi") ||
    label.includes("san pham") ||
    label.includes("product")
  );
}

function getChildSlug(child: any) {
  const raw =
    child?.friendly_url ||
    child?.link ||
    child?.slug ||
    child?.url ||
    "";

  return (
    raw
      .toString()
      .trim()
      .replace(/^\/+|\/+$/g, "")
      .split("/")
      .filter(Boolean)
      .pop() || ""
  );
}

function normalizeCategoryProducts(raw: any): IMenuCategory[] {
  let source: any[] = [];

  if (Array.isArray(raw)) source = raw;
  else if (Array.isArray(raw?.data)) source = raw.data;
  else if (Array.isArray(raw?.data?.data)) source = raw.data.data;
  else if (Array.isArray(raw?.data?.result)) source = raw.data.result;
  else if (Array.isArray(raw?.data?.categories)) source = raw.data.categories;
  else if (Array.isArray(raw?.result)) source = raw.result;
  else if (Array.isArray(raw?.result?.data)) source = raw.result.data;
  else if (Array.isArray(raw?.categories)) source = raw.categories;

  return source.map((cat: any) => ({
    id: Number(cat?.id ?? 0),
    title: cat?.title ?? cat?.name ?? "",
    url: cat?.url ?? cat?.friendly_url ?? null,
    products: Array.isArray(cat?.products)
      ? cat.products.map((p: any) => ({
          id: Number(p?.id ?? 0),
          name: p?.name ?? p?.title ?? "",
          picture: p?.picture ?? p?.image ?? null,
          url: p?.url ?? p?.friendly_url ?? null,
          priceBase: Number(p?.priceBase ?? p?.base_price ?? 0),
          marketPrice: Number(p?.marketPrice ?? p?.market_price ?? 0),
        }))
      : Array.isArray(cat?.items)
      ? cat.items.map((p: any) => ({
          id: Number(p?.id ?? 0),
          name: p?.name ?? p?.title ?? "",
          picture: p?.picture ?? p?.image ?? null,
          url: p?.url ?? p?.friendly_url ?? null,
          priceBase: Number(p?.priceBase ?? p?.base_price ?? 0),
          marketPrice: Number(p?.marketPrice ?? p?.market_price ?? 0),
        }))
      : [],
  }));
}

function formatPrice(value: number) {
  if (!value || Number.isNaN(value)) return "";
  return `${new Intl.NumberFormat("vi-VN").format(value)}₫`;
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);

  const [activeBrand, setActiveBrand] = useState<string | null>(null);
  const [brandCategories, setBrandCategories] = useState<IMenuCategory[]>([]);
  const [activeCategoryId, setActiveCategoryId] = useState<number | null>(null);
  const [mobileMegaLoading, setMobileMegaLoading] = useState(false);

  const location = useLocation();
  const isHome = location.pathname === "/";
  const { headerStyles } = useHeaderScrollMotion(isHome);
  const { data: menuData } = useGetMenu();

  const isTransparent = false;

  const handleCloseMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
    setOpenMenuId(null);
    setActiveBrand(null);
    setBrandCategories([]);
    setActiveCategoryId(null);
    setMobileMegaLoading(false);
  }, []);

  const handleToggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((prev) => !prev);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenMenuId(null);
    setActiveBrand(null);
    setBrandCategories([]);
    setActiveCategoryId(null);
    setMobileMegaLoading(false);
  }, [location.key]);

  const logoStyle = useMemo(() => ({ filter: "none" }), []);

  const handleNavClickCapture = useCallback(
    (e: React.MouseEvent) => {
      const el = e.target as HTMLElement;
      const anchor = el.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";
      if (href.startsWith("/san-pham/")) {
        handleCloseMobileMenu();
      }
    },
    [handleCloseMobileMenu]
  );

  const fetchCategoryProducts = useCallback(async (slugBrand: string) => {
    try {
      setMobileMegaLoading(true);
      setBrandCategories([]);
      setActiveCategoryId(null);

      const res = await fetcher<any>(
        `product/category-products?slug_brand=${slugBrand}`
      );

      const normalized = normalizeCategoryProducts(res);
      setBrandCategories(normalized);
      setActiveCategoryId(normalized[0]?.id ?? null);
    } catch (error) {
      console.error("Lỗi load category-products:", error);
      setBrandCategories([]);
      setActiveCategoryId(null);
    } finally {
      setMobileMegaLoading(false);
    }
  }, []);

  const activeCategory = useMemo(() => {
    return (
      brandCategories.find((item) => item.id === activeCategoryId) ||
      brandCategories[0] ||
      null
    );
  }, [brandCategories, activeCategoryId]);

  return (
    <>
      <motion.header
        className="fixed left-0 top-0 z-[1000] w-full"
        style={headerStyles}
      >
        <BrandStrip />
        <PromoStrip />
        <HeaderInner
          isTransparent={isTransparent}
          mobileMenuOpen={mobileMenuOpen}
          onToggleMobileMenu={handleToggleMobileMenu}
          onCloseMobileMenu={handleCloseMobileMenu}
          menuItems={menuData?.data}
          logoStyle={logoStyle}
        />
      </motion.header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-menu-wrapper"
            className="fixed inset-0 z-[110] desktop:hidden"
            initial={{ opacity: 0, pointerEvents: "none" }}
            animate={{ opacity: 1, pointerEvents: "auto" }}
            exit={{ opacity: 0, pointerEvents: "none" }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <motion.div
              className="absolute inset-0 bg-black/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={handleCloseMobileMenu}
            />

            <motion.aside
              className="absolute left-0 top-0 z-[120] h-full w-[350px] overflow-y-auto bg-white shadow-2xl overscroll-contain"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between border-b border-gray-100 p-4">
                  <img
                    src="/images/logo.png"
                    alt="Logo"
                    className="h-10 w-auto"
                  />
                  <button
                    type="button"
                    onClick={handleCloseMobileMenu}
                    className="p-2 text-gray-500 transition-colors hover:text-red-500"
                  >
                    <X size={24} />
                  </button>
                </div>

                <nav
                  className="flex flex-col gap-2 p-4"
                  onClickCapture={handleNavClickCapture}
                >
                  {menuData?.data?.map((item: IMenuItem) => {
                    const hasChildren =
                      Array.isArray(item.children) && item.children.length > 0;
                    const isDistributor = isDistributorMenuItem(item);
                    const isOpen = openMenuId === item.id;

                    return (
                      <div
                        key={item.id}
                        className="border-b border-gray-100 last:border-0"
                      >
                        {item.isLink && item.link && !hasChildren ? (
                          <Link
                            to={
                              item.link.startsWith("/")
                                ? item.link
                                : `/${item.link}`
                            }
                            className="flex items-center justify-between py-3 text-base font-semibold text-gray-800 transition-colors hover:text-primary"
                          >
                            {item.label}
                          </Link>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenuId((prev) =>
                                prev === item.id ? null : item.id
                              );

                              if (openMenuId === item.id) return;

                              if (isDistributor) {
                                const firstBrand = getChildSlug(item.children?.[0]);
                                if (firstBrand) {
                                  setActiveBrand(firstBrand);
                                  fetchCategoryProducts(firstBrand);
                                }
                              }
                            }}
                            className="flex w-full items-center justify-between py-3 text-left text-base font-semibold text-gray-800 transition-colors hover:text-primary"
                          >
                            <span>{item.label}</span>
                            {hasChildren ? (
                              isOpen ? (
                                <ChevronDown size={18} />
                              ) : (
                                <ChevronRight size={18} />
                              )
                            ) : null}
                          </button>
                        )}

                        {hasChildren && isOpen && !isDistributor && (
                          <div className="flex flex-col gap-2 pb-3 pl-5">
                            {item.children!.map((child) =>
                              child.isLink && child.link ? (
                                <Link
                                  key={child.id}
                                  to={
                                    child.link.startsWith("/")
                                      ? child.link
                                      : `/${child.link}`
                                  }
                                  className="py-2 text-sm font-medium text-gray-600 transition-colors hover:text-primary"
                                >
                                  {child.label}
                                </Link>
                              ) : (
                                <span
                                  key={child.id}
                                  className="cursor-default py-2 text-sm font-medium text-gray-600"
                                >
                                  {child.label}
                                </span>
                              )
                            )}
                          </div>
                        )}

                        {hasChildren && isOpen && isDistributor && (
                          <div className="pb-4">
                            <div className="mt-1 rounded-2xl bg-[#f7f7f7] p-3">
                              <div className="mb-3 text-[14px] font-semibold text-[#111111]">
                                Hãng phân phối
                              </div>

                              <div className="space-y-1">
                                {item.children!.map((child) => {
                                  const brandSlug = getChildSlug(child);
                                  const isBrandActive =
                                    activeBrand === brandSlug;

                                  return (
                                    <button
                                      key={child.id}
                                      type="button"
                                      onClick={() => {
                                        if (!brandSlug) return;
                                        setActiveBrand(brandSlug);
                                        fetchCategoryProducts(brandSlug);
                                      }}
                                      className={`flex w-full items-center rounded-xl px-3 py-2 text-left text-[15px] transition-colors ${
                                        isBrandActive
                                          ? "bg-white font-semibold text-primary"
                                          : "text-[#333333] hover:bg-white"
                                      }`}
                                    >
                                      {child.label}
                                    </button>
                                  );
                                })}
                              </div>

                              <div className="mt-4 border-t border-gray-200 pt-4">
                                {mobileMegaLoading ? (
                                  <div className="text-sm text-gray-500">
                                    Đang tải danh mục...
                                  </div>
                                ) : brandCategories.length === 0 ? (
                                  <div className="text-sm text-gray-500">
                                    Không có danh mục
                                  </div>
                                ) : (
                                  <>
                                    <div className="mb-3 text-[14px] font-semibold text-[#111111]">
                                      Danh mục
                                    </div>

                                    <div className="space-y-1">
                                      {brandCategories.map((category) => {
                                        const isCategoryActive =
                                          activeCategoryId === category.id;

                                        return (
                                          <button
                                            key={category.id}
                                            type="button"
                                            onClick={() =>
                                              setActiveCategoryId(category.id)
                                            }
                                            className={`flex w-full items-center rounded-xl px-3 py-2 text-left text-[14px] transition-colors ${
                                              isCategoryActive
                                                ? "bg-white font-semibold text-primary"
                                                : "text-[#333333] hover:bg-white"
                                            }`}
                                          >
                                            {category.title}
                                          </button>
                                        );
                                      })}
                                    </div>

                                    <div className="mt-4 border-t border-gray-200 pt-4">
                                      <div className="mb-3 text-[14px] font-semibold text-[#111111]">
                                        {activeCategory?.title || "Sản phẩm"}
                                      </div>

                                      {!activeCategory ||
                                      activeCategory.products.length === 0 ? (
                                        <div className="text-sm text-gray-500">
                                          Danh mục này chưa có sản phẩm
                                        </div>
                                      ) : (
                                        <div className="space-y-3">
                                          {activeCategory.products.map(
                                            (product) => (
                                              <Link
                                                key={product.id}
                                                to={`/san-pham/${product.url}`}
                                                className="block rounded-xl bg-white p-3 transition-shadow hover:shadow-md"
                                                onClick={handleCloseMobileMenu}
                                              >
                                                <div className="text-sm font-medium text-[#111111]">
                                                  {product.name}
                                                </div>

                                                <div className="mt-1">
                                                  {product.priceBase > 0 && (
                                                    <div className="text-sm font-semibold text-[#ff7a00]">
                                                      {formatPrice(
                                                        product.priceBase
                                                      )}
                                                    </div>
                                                  )}

                                                  {product.marketPrice > 0 &&
                                                    product.marketPrice >
                                                      product.priceBase && (
                                                      <div className="mt-0.5 text-xs text-gray-400 line-through">
                                                        {formatPrice(
                                                          product.marketPrice
                                                        )}
                                                      </div>
                                                    )}
                                                </div>
                                              </Link>
                                            )
                                          )}
                                        </div>
                                      )}
                                    </div>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </nav>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="h-[64px] desktop:h-[140px]" />
    </>
  );
}
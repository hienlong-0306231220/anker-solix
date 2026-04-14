import { useMemo, useState, useCallback, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { X, ChevronDown, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useHeaderScrollMotion } from "@/hooks/useHeaderScrollMotion";

import { useGetMenu } from "@/features/menu.feature";
import { HeaderInner } from "@/components/layout/header/HeaderInner";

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

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);

  const [activeBrand, setActiveBrand] = useState<string | null>(null);
  const [brandCategories, setBrandCategories] = useState<IMenuCategory[]>([]);
  const [activeCategoryId, setActiveCategoryId] = useState<number | null>(null);
  const [mobileMegaLoading, setMobileMegaLoading] = useState(false);
  const [openBrandSlug, setOpenBrandSlug] = useState<string | null>(null);
  const [openCategoryId, setOpenCategoryId] = useState<number | null>(null);

  const location = useLocation();
  const isHome = location.pathname === "/";
  const { headerStyles } = useHeaderScrollMotion(isHome);
  const { data: menuData } = useGetMenu();

  const isTransparent = false;

  const handleCloseMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
    setOpenMenuId(null);
    setActiveBrand(null);
    setOpenBrandSlug(null);
    setBrandCategories([]);
    setActiveCategoryId(null);
    setOpenCategoryId(null);
    setMobileMegaLoading(false);
  }, []);

  const handleToggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((prev) => !prev);
  }, []);

  useEffect(() => {
    handleCloseMobileMenu();
  }, [location.key, handleCloseMobileMenu]);

  const logoStyle = useMemo(() => ({ filter: "none" }), []);

  const handleNavClickCapture = useCallback(
    (e: React.MouseEvent) => {
      const el = e.target as HTMLElement;
      const anchor = el.closest("a");
      if (!anchor) return;
      handleCloseMobileMenu();
    },
    [handleCloseMobileMenu]
  );

  const fetchCategoryProducts = useCallback(async (slugBrand: string) => {
    try {
      setMobileMegaLoading(true);
      setBrandCategories([]);
      setActiveCategoryId(null);
      setOpenCategoryId(null);

      const res = await fetcher<any>(
        `product/category-products?slug_brand=${slugBrand}`
      );

      const normalized = normalizeCategoryProducts(res);
      setBrandCategories(normalized);
      setActiveCategoryId(null);
      setOpenCategoryId(null);
    } catch (error) {
      console.error("Lỗi load category-products:", error);
      setBrandCategories([]);
      setActiveCategoryId(null);
      setOpenCategoryId(null);
    } finally {
      setMobileMegaLoading(false);
    }
  }, []);

  return (
    <>
      <motion.header
        className="header-root fixed left-0 top-0 z-[1000] w-full"
        style={headerStyles}
      >
        {!mobileMenuOpen && <PromoStrip />}
        {!mobileMenuOpen && (
          <HeaderInner
            isTransparent={isTransparent}
            mobileMenuOpen={mobileMenuOpen}
            onToggleMobileMenu={handleToggleMobileMenu}
            onCloseMobileMenu={handleCloseMobileMenu}
            menuItems={menuData?.data}
            logoStyle={logoStyle}
          />
        )}
      </motion.header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-menu-wrapper"
            className="fixed inset-0 z-[1100] desktop:hidden"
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
              className="absolute right-0 top-0 z-[1200] h-[100dvh] w-[88vw] max-w-[395px] overflow-y-auto bg-[#f8f8f8] shadow-2xl overscroll-contain"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <div className="flex min-h-full flex-col">
                <div className="flex items-center justify-between border-b border-[#d9d9d9] bg-white px-5 py-4">
                  <h2 className="text-[22px] font-semibold text-[#111111]">
                    Danh mục sản phẩm
                  </h2>

                  <button
                    type="button"
                    onClick={handleCloseMobileMenu}
                    className="inline-flex h-9 w-9 items-center justify-center"
                  >
                    <X size={24} />
                  </button>
                </div>

                <nav
                  className="bg-[#f8f8f8]"
                  onClickCapture={handleNavClickCapture}
                >
                  {menuData?.data
                    ?.filter((item: IMenuItem) => item.label !== "Tuyển dụng")
                    .map((item: IMenuItem) => {
                      const itemPath = item.link || "";
                      const hasPath = !!String(itemPath).trim();
                      const hasChildren =
                        Array.isArray(item.children) && item.children.length > 0;
                      const isDistributor = isDistributorMenuItem(item);
                      const isOpen = openMenuId === item.id;

                      return (
                        <div key={item.id} className="border-b border-[#d9d9d9]">
                          {hasPath && !hasChildren ? (
                            <Link
                              to={
                                String(itemPath).startsWith("/")
                                  ? String(itemPath)
                                  : `/${String(itemPath).replace(/^\/+/, "")}`
                              }
                              className="relative flex w-full items-center px-5 py-4 text-left text-[18px] font-medium text-[#111111]"
                              onClick={handleCloseMobileMenu}
                            >
                              <span className="pr-8">{item.label}</span>
                            </Link>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                const nextOpen =
                                  openMenuId === item.id ? null : item.id;
                                setOpenMenuId(nextOpen);

                                if (!nextOpen) return;

                                if (isDistributor) {
                                  setOpenBrandSlug(null);
                                  setActiveBrand(null);
                                  setBrandCategories([]);
                                  setActiveCategoryId(null);
                                  setOpenCategoryId(null);
                                }
                              }}
                              className="relative flex w-full items-center px-5 py-4 text-left text-[18px] font-medium text-[#111111]"
                            >
                              <span className="pr-8">{item.label}</span>

                              {hasChildren &&
                                (isOpen ? (
                                  <ChevronDown
                                    size={18}
                                    strokeWidth={2.2}
                                    className="absolute right-5 top-1/2 -translate-y-1/2 text-[#9ca3af]"
                                  />
                                ) : (
                                  <ChevronRight
                                    size={18}
                                    strokeWidth={2.2}
                                    className="absolute right-5 top-1/2 -translate-y-1/2 text-[#9ca3af]"
                                  />
                                ))}
                            </button>
                          )}

                          {hasChildren && isOpen && !isDistributor && (
                            <div className="pb-2">
                              <div className="ml-5 pl-4">
                                {item.children!.map((child) => {
                                  const childPath =
                                    child.link ||
                                    child.friendly_url ||
                                    child.slug ||
                                    child.url ||
                                    "";

                                  const hasChildPath = !!String(childPath).trim();

                                  return hasChildPath ? (
                                    <Link
                                      key={child.id}
                                      to={
                                        String(childPath).startsWith("/")
                                          ? String(childPath)
                                          : `/${String(childPath).replace(
                                            /^\/+/,
                                            ""
                                          )}`
                                      }
                                      className="relative flex w-full items-center py-3 text-left text-[15px] text-[#334155]"
                                      onClick={handleCloseMobileMenu}
                                    >
                                      <span className="pr-8">
                                        {child.label || child.title}
                                      </span>
                                    </Link>
                                  ) : (
                                    <div
                                      key={child.id}
                                      className="relative flex w-full items-center py-3 text-[15px] text-[#334155]"
                                    >
                                      <span className="pr-8">
                                        {child.label || child.title}
                                      </span>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          )}

                          {hasChildren && isOpen && isDistributor && (
                            <div className="pb-2">
                              {item.children!.map((child) => {
                                const brandSlug = getChildSlug(child);
                                const isBrandOpen =
                                  openBrandSlug === brandSlug;

                                return (
                                  <div key={child.id}>
                                    <div
                                      className={`relative flex w-full items-center px-8 py-3 text-left text-[16px] ${activeBrand === brandSlug
                                        ? "font-medium text-[#00BEFA]"
                                        : "text-[#334155]"
                                        }`}
                                    >
                                      <Link
                                        to={
                                          brandSlug
                                            ? `/hang-phan-phoi/${brandSlug}`
                                            : "#"
                                        }
                                        onClick={handleCloseMobileMenu}
                                        className="flex-1 text-left"
                                      >
                                        {child.label || child.title}
                                      </Link>

                                      <button
                                        type="button"
                                        onClick={async (e) => {
                                          e.preventDefault();
                                          e.stopPropagation();

                                          if (!brandSlug) return;

                                          const next =
                                            openBrandSlug === brandSlug
                                              ? null
                                              : brandSlug;
                                          setOpenBrandSlug(next);

                                          if (next) {
                                            setActiveBrand(brandSlug);
                                            await fetchCategoryProducts(
                                              brandSlug
                                            );
                                          } else {
                                            setBrandCategories([]);
                                            setActiveCategoryId(null);
                                            setOpenCategoryId(null);
                                          }
                                        }}
                                        className="absolute right-5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center"
                                      >
                                        {isBrandOpen ? (
                                          <ChevronDown
                                            size={17}
                                            className="text-[#9ca3af]"
                                          />
                                        ) : (
                                          <ChevronRight
                                            size={17}
                                            className="text-[#9ca3af]"
                                          />
                                        )}
                                      </button>
                                    </div>

                                    {isBrandOpen && (
                                      <div className="ml-8 border-l border-[#d9d9d9] pl-6">
                                        {mobileMegaLoading ? (
                                          <div className="py-3 text-[14px] text-[#64748b]">
                                            Đang tải...
                                          </div>
                                        ) : (
                                          brandCategories.map((category) => {
                                            const isCategoryOpen =
                                              openCategoryId === category.id;

                                            return (
                                              <div key={category.id}>
                                                <Link
                                                  to={
                                                    category.url
                                                      ? `/hang-phan-phoi/${brandSlug}?category=${encodeURIComponent(
                                                        category.url
                                                      )}`
                                                      : `/hang-phan-phoi/${brandSlug}`
                                                  }
                                                  onClick={handleCloseMobileMenu}
                                                  className={`relative flex w-full items-center py-3 text-left text-[15px] ${isCategoryOpen
                                                    ? "text-[#00BEFA]"
                                                    : "text-[#334155]"
                                                    }`}
                                                >
                                                  <span className="pr-8">
                                                    {category.title}
                                                  </span>
                                                </Link>
                                              </div>
                                            );
                                          })
                                        )}
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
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

      <div className="h-[88px] desktop:h-[100px]" />
    </>
  );
}
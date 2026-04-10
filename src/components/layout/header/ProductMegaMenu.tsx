import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import * as productService from "../../../services/product.service";

interface IBrandItem {
  id: number;
  label?: string;
  title?: string;
  friendly_url?: string;
  link?: string;
  slug?: string;
  url?: string;
}

interface ProductMegaMenuProps {
  open: boolean;
  brand?: string;
  brands?: IBrandItem[];
  onHoverBrand?: (slug: string) => void;
  onClose?: () => void;
}

interface IMenuProduct {
  id: number;
  name: string;
  picture?: string | null;
  url?: string | null;
  priceBase: number;
  marketPrice: number;
  stock?: number;
}

interface IMenuCategory {
  id: number;
  title: string;
  url?: string | null;
  products: IMenuProduct[];
}

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function getBrandSlug(item: any) {
  const raw =
    item?.friendly_url ||
    item?.link ||
    item?.slug ||
    item?.url ||
    item?.title?.toLowerCase() ||
    item?.label?.toLowerCase() ||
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

function getBrandLabel(item: any) {
  return item?.label || item?.title || "";
}

function getImageSrc(path?: string | null) {
  if (!path) return "/default-product.jpg";
  if (/^(https?:)?\/\//i.test(path)) return path;

  const cleanPath = String(path).replace(/^\/+/, "");
  return `http://192.168.245.190:8030/${cleanPath}`;
}

function getProductLink(product: IMenuProduct) {
  if (product?.url) return `/san-pham/${product.url}`;
  return "#";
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
        stock: Number(p?.stock ?? 0),
      }))
      : Array.isArray(cat?.items)
        ? cat.items.map((p: any) => ({
          id: Number(p?.id ?? 0),
          name: p?.name ?? p?.title ?? "",
          picture: p?.picture ?? p?.image ?? null,
          url: p?.url ?? p?.friendly_url ?? null,
          priceBase: Number(p?.priceBase ?? p?.base_price ?? 0),
          marketPrice: Number(p?.marketPrice ?? p?.market_price ?? 0),
          stock: Number(p?.stock ?? 0),
        }))
        : [],
  }));
}

function formatPrice(value: number) {
  if (!value || Number.isNaN(value)) return "";
  return `${new Intl.NumberFormat("vi-VN").format(value)}₫`;
}

export default function ProductMegaMenu({
  open,
  brand = "ecoflow",
  brands = [],
  onHoverBrand,
  onClose,
}: ProductMegaMenuProps) {
  const { data, isLoading } = useQuery({
    queryKey: ["category-products", brand],
    queryFn: async () => {
      const res = await productService.getCategoryProducts(brand);
      return normalizeCategoryProducts(res);
    },
    enabled: !!brand && open,
    staleTime: 30_000,
    retry: 1,
  });

  const categories = useMemo<IMenuCategory[]>(() => {
    return Array.isArray(data) ? data : [];
  }, [data]);

  const [activeBrand, setActiveBrand] = useState(brand);
  const [activeCategoryId, setActiveCategoryId] = useState<number | null>(null);

  useEffect(() => {
    setActiveBrand(brand);
  }, [brand]);

  useEffect(() => {
    if (categories.length > 0) {
      setActiveCategoryId(categories[0].id);
    } else {
      setActiveCategoryId(null);
    }
  }, [categories, activeBrand]);

  const activeCategory = useMemo(() => {
    return (
      categories.find((item) => item.id === activeCategoryId) ||
      categories[0] ||
      null
    );
  }, [categories, activeCategoryId]);

  if (!open) return null;

  return (
    <div
      className="fixed left-0 top-[140px] z-[900] w-full border-t border-black/10 bg-[#f3f3f3] shadow-[0_18px_60px_rgba(0,0,0,0.12)]"
      onMouseLeave={onClose}
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="grid min-h-[560px] grid-cols-[300px_280px_minmax(0,1fr)]">
          <div className="border-r border-black/10 bg-[#efefef] px-7 py-6">
            <div className="flex flex-col gap-1">
              {brands.map((item) => {
                const slug = getBrandSlug(item);
                const active = slug === activeBrand;

                return (
                  <Link
                    key={item.id}
                    to={`/hang-phan-phoi/${slug}`}
                    onMouseEnter={() => {
                      if (!slug) return;
                      setActiveBrand(slug);
                      onHoverBrand?.(slug);
                    }}
                    className={cn(
                      "flex min-h-[44px] items-center rounded-xl px-5 text-left text-[15px] font-normal transition-all duration-200",
                      active
                        ? "bg-white font-medium text-[#00AEEF]"
                        : "text-[#111111] hover:bg-white hover:text-[#00AEEF]"
                    )}
                  >
                    {getBrandLabel(item)}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="border-r border-black/10 bg-[#f5f5f5] px-7 py-6">
            {isLoading ? (
              <div className="text-[14px] text-[#666666]">Đang tải danh mục...</div>
            ) : categories.length === 0 ? (
              <div className="text-[14px] text-red-500">Không có danh mục</div>
            ) : (
              <div className="flex flex-col gap-1">
                {categories.map((category) => {
                  const isActive = category.id === activeCategoryId;

                  return (
                    <button
                      key={category.id}
                      type="button"
                      onMouseEnter={() => setActiveCategoryId(category.id)}
                      className={cn(
                        "flex min-h-[44px] items-center rounded-xl px-5 text-left text-[15px] font-normal leading-[1.35] transition-all duration-200",
                        isActive
                          ? "bg-white font-medium text-[#00AEEF]"
                          : "text-[#111111] hover:bg-white hover:text-[#00AEEF]"
                      )}
                    >
                      {category.title}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="bg-[#f7f7f7] px-10 py-5">
            {isLoading ? (
              <div className="text-[14px] text-[#666666]">Đang tải sản phẩm...</div>
            ) : !activeCategory ? (
              <div className="text-[14px] text-red-500">Không có sản phẩm</div>
            ) : (
              <>
                <h3 className="mb-5 text-[23px] font-normal tracking-[-0.02em] text-[#111111]">
                  {activeCategory.title}
                </h3>

                {activeCategory.products.length === 0 ? (
                  <div className="text-[14px] text-[#666666]">
                    Danh mục này chưa có sản phẩm
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-7">
                    {activeCategory.products.slice(0, 10).map((product) => (
                      <Link
                        key={product.id}
                        to={getProductLink(product)}
                        onClick={onClose}
                        className="group flex h-[240px] flex-col bg-white px-5 pb-4 pt-4 transition-all duration-300 hover:shadow-[0_10px_24px_rgba(0,0,0,0.06)]"
                      >
                        <div className="flex h-[130px] w-full items-center justify-center overflow-hidden">
                          <img
                            src={getImageSrc(product.picture)}
                            alt={product.name}
                            className="max-h-[104px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>

                        <div className="mt-4 min-h-[72px]">
                          <h4 className="line-clamp-3 text-center text-[15px] font-normal leading-[1.2] text-[#111111]">
                            {product.name}
                          </h4>
                        </div>

                        <div className="mt-auto text-center">
                          {product.priceBase > 0 && (
                            <p className="text-[14px] font-semibold text-[#00BEFA]">
                              {formatPrice(product.priceBase)}
                            </p>
                          )}

                          {product.marketPrice > 0 &&
                            product.marketPrice > product.priceBase && (
                              <p className="mt-2 text-[12px] text-[#8f8f8f] line-through">
                                {formatPrice(product.marketPrice)}
                              </p>
                            )}
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
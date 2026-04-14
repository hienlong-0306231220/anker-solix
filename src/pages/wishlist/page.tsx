import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import Pagination from "@/components/common/Pagination";
import { Button } from "@/components/ui/button";
import { useCreateCart } from "@/features/cart.feature";
import { useToggleWishlist, useWishlist } from "@/features/wishlist.feature";
import { IAddCart } from "@/interfaces/model/ICart.interface";
import { IProductBase } from "@/interfaces/model/IProduct.interface";
import {
  calcDiscountPercentage,
  getMarketPrice,
  getPrice,
  getValidData,
} from "@/lib/common.until";
import { buildSeo } from "@/lib/seo";
import { useAuthStore } from "@/stores/auth.store";
import { Heart, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import SeoMeta from "@/components/common/SeoMeta";
import { brand } from "@/constants/values.constant";

const title = "Smart Connection - Sản phẩm yêu thích";
const description =
  "SMC (Smart Connection) cung cấp giải pháp Smart Home & IoT chính hãng, tư vấn triển khai trọn gói, bảo hành rõ ràng và giá trị bền vững cho gia đình, doanh nghiệp.";
const siteUrl = "https://smartconnection.com.vn";
const canonical = `${siteUrl}/`;
const ogImage = `${siteUrl}/images/logo.png`;
const geoPosition = "10.7746;106.7030";

const wishlistSeo = buildSeo({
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

function WishlistProductCard({
  product,
  onRemove,
  isRemoving,
}: {
  product: IProductBase;
  onRemove: (product: IProductBase) => void;
  isRemoving: boolean;
}) {
  const discount = calcDiscountPercentage(product.priceBase, product.marketPrice);

  return (
    <Link
      to={`/san-pham/${product.url}`}
      className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        {discount > 0 && product.stock > 0 && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-white">
            -{discount}%
          </span>
        )}

        {product.stock <= 0 && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white">
            Hết hàng
          </span>
        )}

        <button
          type="button"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            onRemove(product);
          }}
          disabled={isRemoving}
          aria-label={`Xóa ${product.name} khỏi danh sách yêu thích`}
          className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-red-500 shadow transition hover:bg-red-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Heart className="h-4 w-4 fill-current" />
        </button>

        <img
          src={product.picture}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="space-y-3 p-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary/80">
          Sản phẩm yêu thích
        </p>

        <h3 className="line-clamp-2 min-h-[56px] text-lg font-semibold leading-7 text-slate-900">
          {product.name}
        </h3>

        <div className="flex items-end gap-2">
          <span className="text-2xl font-bold text-slate-900">{getPrice(product)}</span>
          {getMarketPrice(product) && (
            <s className="pb-1 text-sm text-slate-400">{getMarketPrice(product)}</s>
          )}
        </div>
      </div>
    </Link>
  );
}

export default function WishlistPage() {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [removingProductIds, setRemovingProductIds] = useState<number[]>([]);
  const [optimisticRemovedIds, setOptimisticRemovedIds] = useState<number[]>([]);

  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;

  const { mutate: createCart, isPending: isAddingAll } = useCreateCart();
  const { mutate: toggleWishlist } = useToggleWishlist();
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

  useEffect(() => {
    if (optimisticRemovedIds.length === 0) {
      return;
    }

    const productIdSet = new Set(products.map((product) => product.id));
    setOptimisticRemovedIds((prev) =>
      prev.filter((id) => productIdSet.has(id)),
    );
  }, [optimisticRemovedIds.length, products]);

  const displayProducts = useMemo(
    () =>
      products.filter(
        (product) => !optimisticRemovedIds.includes(product.id),
      ),
    [optimisticRemovedIds, products],
  );

  const addAllPayload = useMemo<IAddCart[]>(
    () =>
      displayProducts
        .filter((product) => product.stock > 0)
        .map((product) => ({
          brand,
          productId: product.id,
          quantity: 1,
          slug: product.url,
          option: [],
        })),
    [displayProducts],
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

  const handleAddAllToCart = useCallback(() => {
    if (!isAuthenticated) {
      toast.warning("Yêu cầu đăng nhập", {
        description: "Đăng nhập để thêm sản phẩm vào giỏ hàng.",
        position: "top-center",
        action: {
          label: "Đăng nhập",
          onClick: () => navigate("/dang-nhap"),
        },
      });
      return;
    }

    if (addAllPayload.length === 0) {
      toast.warning("Không có sản phẩm khả dụng để thêm vào giỏ", {
        position: "top-center",
      });
      return;
    }

    createCart(addAllPayload);
  }, [addAllPayload, createCart, isAuthenticated, navigate]);

  const handleRemoveWishlistItem = useCallback(
    (product: IProductBase) => {
      if (!isAuthenticated) {
        toast.warning("Yêu cầu đăng nhập", {
          description: "Đăng nhập để sử dụng sản phẩm yêu thích.",
          position: "top-center",
          action: {
            label: "Đăng nhập",
            onClick: () => navigate("/dang-nhap"),
          },
        });
        return;
      }

      setRemovingProductIds((prev) => {
        if (prev.includes(product.id)) {
          return prev;
        }
        return [...prev, product.id];
      });

      setOptimisticRemovedIds((prev) => {
        if (prev.includes(product.id)) {
          return prev;
        }
        return [...prev, product.id];
      });

      toggleWishlist(product.url, {
        onSuccess: (response) => {
          toast.success(response.message ?? "Đã xóa khỏi danh sách yêu thích", {
            position: "top-center",
          });
        },
        onError: () => {
          setOptimisticRemovedIds((prev) =>
            prev.filter((id) => id !== product.id),
          );
          toast.error("Xóa sản phẩm khỏi danh sách yêu thích thất bại", {
            position: "top-center",
          });
        },
        onSettled: () => {
          setRemovingProductIds((prev) =>
            prev.filter((id) => id !== product.id),
          );
        },
      });
    },
    [isAuthenticated, navigate, toggleWishlist],
  );

  return (
    <div className="container mx-auto max-w-7xl px-4 pb-8 pt-[108px] md:my-5 md:pb-12 desktop:pt-12">
      <SeoMeta {...wishlistSeo} />
      <div>
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold leading-tight text-slate-900 md:text-5xl">
              Sản phẩm yêu thích
            </h1>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
              {total} mục trong danh sách của bạn
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              className="h-11 rounded-xl border border-primary bg-primary px-5 text-white hover:bg-white hover:text-primary"
              onClick={handleAddAllToCart}
              disabled={isAddingAll || displayProducts.length === 0}
            >
              <ShoppingCart className="h-4 w-4" />
              {isAddingAll ? "Đang thêm..." : "Thêm tất cả vào giỏ"}
            </Button>
          </div>
        </div>

        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <div className="h-10 w-10 animate-spin rounded-full border-b-2 border-primary"></div>
          </div>
        )}

        {isError && (
          <div className="flex items-center justify-center py-12">
            <p className="text-red-500">
              {(error as Error)?.message || "Không tải được danh sách yêu thích."}
            </p>
          </div>
        )}

        {!isLoading && !isError && (
          <>
            {isFetching && (
              <div className="py-2 text-center text-sm text-gray-500">
                Đang cập nhật...
              </div>
            )}

            {displayProducts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 py-16 text-center text-slate-500">
                Chưa có sản phẩm yêu thích.
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {displayProducts.map((product) => (
                    <WishlistProductCard
                      key={product.id}
                      product={product}
                      onRemove={handleRemoveWishlistItem}
                      isRemoving={removingProductIds.includes(product.id)}
                    />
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
    </div>
  );
}

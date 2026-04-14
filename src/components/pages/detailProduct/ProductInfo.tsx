import { useEffect, useRef, useState } from "react";
import { Headset, Heart, ShoppingCart, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { IOption, IProduct } from "@/interfaces/model/IProduct.interface";
import {
  calcDiscountPercentage,
  formatPrice,
  getMarketPrice,
  getPrice,
  getValidData,
} from "@/lib/common.until";
import { IAddCart } from "@/interfaces/model/ICart.interface";
import { brand } from "@/constants/values.constant";
import { Button } from "@/components/ui/button";
import Quantity from "@/components/common/Quantity";
import OptionsProduct from "@/components/pages/detailProduct/OptionsProduct";
import PostProduct from "@/components/pages/detailProduct/PostProduct";
import { useCreateCart, useBuyNow } from "@/features/cart.feature";
import { useCreateOrder } from "@/features/order.feature";
import { useToggleWishlist } from "@/features/wishlist.feature";
import { useAuthStore } from "@/stores/auth.store";

const buildDefaultSelections = (optionList: IOption[] = []): IAddCart["option"] =>
  optionList.flatMap((item) => {
    const firstValue = item.values?.[0];

    if (!firstValue) return [];

    return [
      {
        optionId: item.optionId,
        valueId: firstValue.id,
        price: firstValue.price ?? 0,
        name: firstValue.value ?? "",
      },
    ];
  });

export default function ProductInfo({
  product,
  options,
}: {
  product: IProduct;
  options: IOption[];
}) {
  const [option, setOption] = useState<IOption[]>(options ?? []);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const navigate = useNavigate();
  const { mutate: createCart, isPending: isAdding } = useCreateCart();
  const { mutate: toggleWishlist, isPending: isToggling } =
    useToggleWishlist();
  const { mutate: buyNow, isPending: isBuyingNow } = useBuyNow();
  const { mutate: createOrder, isPending: isCreatingOrder } = useCreateOrder();
  const [isFavorite, setIsFavorite] = useState<boolean>(product.isFavorite);

  const [select, setSelect] = useState<IAddCart>(() => ({
    brand: brand,
    productId: product.id,
    quantity: product.quantity,
    slug: product.url,
    option: buildDefaultSelections(options ?? []),
  }));
  const lastProductIdRef = useRef(product.id);

  const isAvailable = product.stock > 0 && product.status === true;

  useEffect(() => {
    setIsFavorite(product.isFavorite);
  }, [product.id, product.isFavorite]);

  useEffect(() => {
    if (lastProductIdRef.current === product.id) return;

    lastProductIdRef.current = product.id;
    setOption(options ?? []);
    setSelect((prev) => ({
      ...prev,
      productId: product.id,
      quantity: product.quantity,
      slug: product.url,
      option: buildDefaultSelections(options ?? []),
    }));
  }, [options, product.id, product.quantity, product.url]);

  useEffect(() => {
    if (!options?.length) return;

    setOption(options);
    setSelect((prev) => ({
      ...prev,
      option: buildDefaultSelections(options),
    }));
  }, [options]);

  const priceText = getPrice(product);
  const shouldShowPrice = product.stock > 0 && product.priceBase > 0;

  const handleOptionSelect = (
    index: number,
    optionId: number,
    valueId: number,
    isChild: boolean,
    newOptionData?: IOption[],
    price?: number,
    name?: string,
  ) => {
    const nextOptionData =
      Array.isArray(newOptionData) && newOptionData.length > 0
        ? newOptionData
        : null;

    if (nextOptionData) setOption(nextOptionData);

    setSelect((prev) => ({
      ...prev,
      option:
        isChild || !nextOptionData
          ? prev.option.map((item, i) =>
            i === index
              ? {
                optionId,
                valueId,
                price: price ?? 0,
                name: name ?? "",
              }
              : item,
          )
          : nextOptionData.map((item, idx) => {
            const defaultValue = item.values?.[0];
            const prevValue = prev.option[idx];

            return {
              optionId: idx === index ? optionId : item.optionId,
              valueId:
                idx === index
                  ? valueId
                  : defaultValue?.id ?? prevValue?.valueId ?? 0,
              price:
                idx === index
                  ? price ?? 0
                  : defaultValue?.price ?? prevValue?.price ?? 0,
              name:
                idx === index
                  ? name ?? ""
                  : defaultValue?.value ?? prevValue?.name ?? "",
            };
          }),
    }));
  };

  const increaseQuantity = () => {
    setSelect((prev) => ({
      ...prev,
      quantity: prev.quantity + 1,
    }));
  };

  const decreaseQuantity = () => {
    setSelect((prev) => ({
      ...prev,
      quantity: prev.quantity > 1 ? prev.quantity - 1 : prev.quantity,
    }));
  };

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      toast.warning("Yêu cầu đăng nhập", {
        description: "Đăng nhập để có thể thêm vào giỏ hàng.",
        position: "top-center",
        action: {
          label: "Đăng nhập",
          onClick: () => navigate("/dang-nhap"),
        },
      });
      return;
    }

    createCart([select]);
  };

  const handleBuyNow = () => {
    if (!isAuthenticated) {
      toast.warning("Yêu cầu đăng nhập", {
        description: "Đăng nhập để có thể mua hàng.",
        position: "top-center",
        action: {
          label: "Đăng nhập",
          onClick: () => navigate("/dang-nhap"),
        },
      });
      return;
    }

    // Step 1: Add to cart
    buyNow([select], {
      onSuccess: (response) => {
        const cartItems = response.data;
        if (cartItems && cartItems.length > 0) {
          // Step 2: Create order with the newly added cart item
          const orderItems = cartItems.map((item) => ({
            cartId: item.id,
            productId: item.productId,
            quantity: item.quantity,
            selectedOptions: item.selectedOptions,
          }));

          createOrder({
            brand: brand,
            items: orderItems,
          });
        }
      },
    });
  };

  const handleToggleFavorite = () => {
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

    toggleWishlist(product.url, {
      onSuccess: (response) => {
        const valid = getValidData(response);
        const nextState = valid?.product?.isFavorite ?? !isFavorite;
        setIsFavorite(nextState);
        toast.success(response.message ?? "Cập nhật yêu thích thành công", {
          position: "top-center",
        });
      },
      onError: (error) => {
        console.error("Toggle wishlist failed:", error);
        toast.error("Cập nhật yêu thích thất bại", {
          position: "top-center",
        });
      },
    });
  };

  return (
    <div className="space-y-5">
      {/* Title */}
      <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl text-balance">
          {product.name}
        </h1>
        <button
          type="button"
          onClick={handleToggleFavorite}
          disabled={isToggling}
          aria-pressed={isFavorite}
          aria-label="Yêu thích"
          className={`shrink-0 inline-flex items-center justify-center rounded-full border p-2 transition-colors ${isFavorite
            ? "border-primary text-primary bg-primary/10"
            : "border-gray-200 text-gray-500 hover:text-primary hover:border-primary"
            }`}
        >
          <Heart className={isFavorite ? "fill-primary" : ""} size={20} />
        </button>
      </div>

      <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/40 p-4">
        {/* Stock Status */}
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${isAvailable
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
              }`}
          >
            {isAvailable ? "Còn hàng" : "Liên hệ kinh doanh"}
          </span>
        </div>

        {/* Price */}
        {shouldShowPrice ? (
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="text-3xl font-bold text-primary">{priceText}</span>

            {getMarketPrice(product) && (
              <>
                <span className="text-lg text-gray-400 line-through">
                  {getMarketPrice(product)}
                </span>
                {product.marketPrice !== undefined &&
                  calcDiscountPercentage(product.priceBase, product.marketPrice) >
                  0 && (
                    <span className="rounded-md bg-red-100 px-2 py-0.5 text-sm font-semibold text-red-600">
                      -
                      {calcDiscountPercentage(
                        product.priceBase,
                        product.marketPrice,
                      )}
                      %
                    </span>
                  )}
              </>
            )}
          </div>
        ) : (
          <div className="text-2xl font-bold text-primary">Liên hệ</div>
        )}
      </div>

      {/* Short Description */}
      {product.shortDescription && (
        <PostProduct data={product.shortDescription} />
      )}
      <OptionsProduct
        options={option}
        select={select}
        onOptionChange={handleOptionSelect}
      />

      <div className="space-y-2">
        <label className="text-sm font-semibold text-gray-700">
          Số lượng
        </label>
        <Quantity
          quantity={select.quantity}
          onHandleIncrease={increaseQuantity}
          onHandleDecrease={decreaseQuantity}
        />
      </div>

      <div className="sticky bottom-0 z-20 -mx-1 border-t border-slate-200 bg-white/95 px-1 pb-0 pt-3 backdrop-blur supports-[backdrop-filter]:bg-white/85 lg:-bottom-4">
        {/* Subtotal */}
        {shouldShowPrice && (
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
            <div className="flex items-start justify-between md:flex-row md:items-center flex-col">
              <span className="text-gray-600">Giá tạm tính:</span>
              <div className="flex items-end gap-3">
                <span className="text-2xl font-bold text-primary">
                  {formatPrice(product.priceBase * select.quantity)}
                </span>
                {getMarketPrice(product) && (
                  <>
                    <span className="text-base text-gray-400 line-through">
                      {formatPrice(product.marketPrice * select.quantity)}
                    </span>
                    {product.marketPrice !== undefined &&
                      calcDiscountPercentage(
                        product.priceBase,
                        product.marketPrice,
                      ) > 0 && (
                        <span className="rounded-md bg-red-100 px-2 py-0.5 text-sm font-semibold text-red-600">
                          -
                          {calcDiscountPercentage(
                            product.priceBase,
                            product.marketPrice,
                          )}
                          %
                        </span>
                      )}
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* CTA Buttons */}
        {shouldShowPrice ? (
          <div className="flex flex-col gap-3 pt-3 sm:flex-row">
            <Button
              disabled={!isAvailable || isAdding}
              size="lg"
              className="flex-1 rounded-xl py-4 text-base font-semibold text-white md:py-6"
              onClick={handleAddToCart}
            >
              <ShoppingCart className="w-5 h-5" />
              Thêm vào giỏ
            </Button>
            <Button
              variant="outline"
              disabled={!isAvailable || isBuyingNow || isCreatingOrder}
              size="lg"
              className="flex-1 rounded-xl border-2 border-primary bg-transparent py-4 text-base font-semibold text-primary hover:bg-primary/5 md:py-6"
              onClick={handleBuyNow}
            >
              <Zap className="w-5 h-5" />
              {isBuyingNow || isCreatingOrder ? "Đang xử lý..." : "Mua ngay"}
            </Button>
          </div>
        ) : (
          <Button
            asChild
            variant="outline"
            size="lg"
            disabled={!isAvailable}
            className="flex-1 w-full rounded-xl border-2 border-primary bg-transparent py-6 text-base font-semibold text-primary hover:bg-primary/5"
          >
            <a href="tel:0378949705" className="flex items-center gap-2">
              <Headset className="w-5 h-5" />
              Liên hệ
            </a>
          </Button>
        )}
      </div>
    </div>
  );
}

import { useEffect, useMemo, useState } from "react";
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
import ProductAvailableAt from "./ProductAvailableAt";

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

  const [select, setSelect] = useState<IAddCart>({
    brand: brand,
    productId: product.id,
    quantity: product.quantity,
    slug: product.url,
    option: options.map((item) => ({
      optionId: item.optionId,
      valueId: item.values[0].id,
      price: item.values[0].price,
      name: item.values[0].value,
    })),
  });

  const totalOptionPrice = useMemo(
    () => select.option.reduce((sum, o) => sum + o.price, 0),
    [select.option],
  );

  const isAvailable = product.stock > 0 && product.status === true;

  useEffect(() => {
    setIsFavorite(product.isFavorite);
  }, [product.id, product.isFavorite]);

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
    if (newOptionData) setOption(newOptionData);

    setSelect((prev) => ({
      ...prev,
      option:
        isChild || !newOptionData
          ? prev.option.map((item, i) =>
            i === index
              ? { optionId, valueId, price: price || 0, name: name || "" }
              : item,
          )
          : newOptionData.map((item, idx) => ({
            optionId: idx === index ? optionId : item.optionId,
            valueId: idx === index ? valueId : item.values[0].id,
            price: idx === index ? price || 0 : item.values[0].price || 0,
            name: idx === index ? name || "" : item.values[0].value || "",
          })),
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
    <div className="space-y-6">
      {/* Title */}
      <div className="flex items-start justify-between gap-4">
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

      {/* Short Description */}
      {product.shortDescription && (
        <PostProduct data={product.shortDescription} />
      )}

      {/* chi nhánh có hàng - memoized để tránh re-render */}
      {useMemo(
        () => (
          <ProductAvailableAt slug={product.url} />
        ),
        [product.url],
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

      {/* Subtotal */}
      {shouldShowPrice && (
        <div className="p-4 rounded-lg bg-primary/5">
          <div className="flex items-start md:items-center justify-between md:flex-row flex-col">
            <span className="text-gray-600">Giá tạm tính:</span>
            <div className="flex items-end gap-3">
              <span className="text-2xl font-bold text-primary">
                {formatPrice(
                  (product.priceBase + totalOptionPrice) * select.quantity,
                )}
              </span>
              {getMarketPrice(product) && (
                <>
                  <span className="text-base text-gray-400 line-through">
                    {formatPrice(
                      (product.marketPrice + totalOptionPrice) *
                      select.quantity,
                    )}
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
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            disabled={!isAvailable || isAdding}
            size="lg"
            className="flex-1 py-4 md:py-6 text-base font-semibold text-white rounded-xl"
            onClick={handleAddToCart}
          >
            <ShoppingCart className="w-5 h-5" />
            Thêm vào giỏ
          </Button>
          <Button
            variant="outline"
            disabled={!isAvailable || isBuyingNow || isCreatingOrder}
            size="lg"
            className="flex-1 py-4 md:py-6 text-base font-semibold bg-transparent border-2 rounded-xl border-primary text-primary hover:bg-primary/5"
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
          className="flex-1 w-full py-6 text-base font-semibold bg-transparent border-2 rounded-xl border-primary text-primary hover:bg-primary/5"
        >
          <a href="tel:0378949705" className="flex items-center gap-2">
            <Headset className="w-5 h-5" />
            Liên hệ
          </a>
        </Button>
      )}
    </div>
  );
}

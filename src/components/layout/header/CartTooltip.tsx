import { memo, useCallback, useEffect, useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ICart } from "@/interfaces/model/ICart.interface";
import { formatPrice } from "@/lib/common.until";
import { ShoppingCart, ArrowRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useAuthStore } from "@/stores/auth.store";
import { Button } from "@/components/ui/button";
import { useCreateOrder } from "@/features/order.feature";
import { ICreateOrderRequest } from "@/interfaces/model/IOrder.interface";
import { brand } from "@/constants/values.constant";
import { useRemoveCart, useUpdateCart } from "@/features/cart.feature";
import CartItem from "@/components/layout/header/CartItem";

type CartItemGroup = {
  key: string;
  items: ICart["items"];
};

const EMPTY_CART_ITEMS: ICart["items"] = [];

type Props = {
  data: ICart;
  iconColor?: string;
  iconSize?: number;
  className?: string;
};

function CartTooltip({
  data,
  iconColor = "currentColor",
  iconSize = 24,
  className,
}: Props) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const count = data?.items?.length ?? 0;
  const items = data?.items ?? EMPTY_CART_ITEMS;
  const groupedItems = useMemo<CartItemGroup[]>(() => {
    const groups = new Map<string, ICart["items"]>();

    items.forEach((item) => {
      const groupKey = `${item.productId}-${item.slug}`;
      const group = groups.get(groupKey);

      if (group) {
        group.push(item);
        return;
      }

      groups.set(groupKey, [item]);
    });

    return Array.from(groups.entries()).map(([key, grouped]) => ({
      key,
      items: grouped,
    }));
  }, [items]);
  const { mutate: createOrder, isPending: creatingOrder } = useCreateOrder();
  const { mutate: updateCart, isPending: updatingCart } = useUpdateCart();
  const { mutate: removeCart, isPending: removingCart } = useRemoveCart();

  const isMutating = creatingOrder || updatingCart || removingCart;

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.search, location.hash]);

  const handleCheckout = () => {
    if (!isAuthenticated || creatingOrder || items.length === 0) return;
    setOpen(false);

    const payload: ICreateOrderRequest = {
      brand,
      items: items.map((item) => ({
        cartId: item.id,
        productId: item.productId,
        quantity: item.quantity,
        selectedOptions: item.selectedOptions ?? [],
      })),
    };

    createOrder(payload);
  };

  const handleUpdateQuantity = useCallback((id: number, newQuantity: number) => {
    if (isMutating || newQuantity < 1) return;
    updateCart({ items: [{ cartId: id, brand, quantity: newQuantity }] });
  }, [isMutating, updateCart]);

  const handleRemove = useCallback((id: number) => {
    if (isMutating) return;
    removeCart({ items: [{ cartId: id, brand }] });
  }, [isMutating, removeCart]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label="Giỏ hàng"
          className={`relative p-1 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-transform hover:scale-105 ${className ?? ""}`}
        >
          <ShoppingCart color={iconColor} strokeWidth={2} size={iconSize} />
          {count > 0 && (
            <span className="absolute -top-1 -right-1 rounded-full bg-primary text-white text-[11px] font-semibold px-1.5 min-w-[18px] h-[18px] flex items-center justify-center shadow-md">
              {count > 99 ? "99+" : count}
            </span>
          )}
        </button>
      </DialogTrigger>

      <DialogContent
        className="!left-auto !top-0 !right-0 !translate-x-0 !translate-y-0 !h-screen !w-full !max-w-[460px] gap-0 p-0 border-l border-border bg-white shadow-[-10px_0_30px_rgba(0,0,0,0.12)] overflow-hidden flex flex-col data-[state=open]:slide-in-from-right data-[state=closed]:slide-out-to-right sm:rounded-none"
      >
        <DialogTitle className="sr-only">Giỏ hàng</DialogTitle>
        <DialogDescription className="sr-only">
          Danh sách sản phẩm trong giỏ hàng
        </DialogDescription>

        {!isAuthenticated ? (
          <div className="h-full flex flex-col items-center justify-center px-6 text-center">
            <p className="text-lg font-semibold text-text_primary mb-2">Bạn chưa đăng nhập</p>
            <p className="text-sm text-text_primary/80 mb-4">
              Đăng nhập để xem và quản lý giỏ hàng của bạn.
            </p>
            <Link to="/dang-nhap">
              <Button className="h-10 px-6 bg-primary hover:bg-primary/90 text-white">
                Đăng nhập ngay
              </Button>
            </Link>
          </div>
        ) : count > 0 ? (
          <div className="flex h-full min-h-0 flex-col">
            <div className="shrink-0 px-6 pt-7 pb-5 border-b border-border/60">
              <p className="text-2xl font-bold text-text_primary leading-tight">Giỏ hàng</p>
              <p className="text-sm text-primary mt-1">{count} sản phẩm</p>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {groupedItems.map((group, index) => (
                <CartItem
                  key={group.key}
                  items={group.items}
                  index={index}
                  disabled={isMutating}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemove={handleRemove}
                />
              ))}
            </div>

            <div className="shrink-0 p-6 border-t border-border/60 bg-white">
              <div className="space-y-2 mb-5">
                <div className="flex items-center justify-between text-sm text-text_primary/80">
                  <span>Tạm tính</span>
                  <span>{formatPrice(data.totalAmount)}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-border/70">
                  <span className="text-lg font-semibold text-text_primary">Tổng cộng</span>
                  <span className="text-2xl font-bold text-primary tracking-tight">
                    {formatPrice(data.totalAmount)}
                  </span>
                </div>
              </div>

              <Button
                onClick={handleCheckout}
                disabled={creatingOrder || items.length === 0}
                className="w-full h-12 text-base font-semibold bg-gradient-to-r from-primary to-primary hover:from-primary hover:to-primary/90 text-white"
              >
                <span className="inline-flex items-center gap-2">
                  {creatingOrder ? "Đang xử lý..." : "Tiến hành thanh toán"}
                  {!creatingOrder && <ArrowRight className="size-4" />}
                </span>
              </Button>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center py-8 px-6 text-center">
            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-3">
              <ShoppingCart className="w-10 h-10 text-primary" strokeWidth={1.5} />
            </div>
            <p className="text-base font-medium text-text_primary mb-1">Giỏ hàng trống</p>
            <p className="text-sm text-text_primary/70">Hãy thêm sản phẩm vào giỏ hàng nhé.</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

export const RenderCartTooltip = memo(CartTooltip);
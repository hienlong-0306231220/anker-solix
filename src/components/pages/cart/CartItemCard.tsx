import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUpdateCart, useRemoveCart } from "@/features/cart.feature";
import { ICartProduct } from "@/interfaces/model/ICart.interface";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { formatPrice } from "@/lib/common.until";
import { urlImage, brand } from "@/constants/values.constant";
import Quantity from "@/components/common/Quantity";
import { DeleteItem } from "@/components/pages/cart/DeleteItem";

interface CartItemCardProps {
  item: ICartProduct;
  isSelected: boolean;
  onToggleSelect: (id: number) => void;
}

export function CartItemCard({
  item,
  isSelected,
  onToggleSelect,
}: CartItemCardProps) {
  const { mutate: updateCart, isPending: updating } = useUpdateCart();
  const { mutate: removeCart, isPending: removing } = useRemoveCart();

  const handleDecrease = () => {
    if (updating || removing) return;
    if (item.quantity > 1) {
      const quantity = item.quantity - 1;
      updateCart({ items: [{ cartId: item.id, brand, quantity }] });
    }
  };

  const handleIncrease = () => {
    if (updating || removing) return;
    const quantity = item.quantity + 1;
    updateCart({ items: [{ cartId: item.id, brand, quantity }] });
  };



  const hasDiscount = item.marketPrice > item.priceBase;

  return (
    <Card className="relative py-4">
      <DeleteItem item={item} onRemove={removeCart} processing={removing} />

      <CardContent className="flex gap-4 p-4 pt-0">
        <div className="flex items-start pt-1">
          <Checkbox
            checked={isSelected}
            onCheckedChange={() => onToggleSelect(item.id)}
            aria-label={`Chọn ${item.name}`}
            className="data-[state=checked]:bg-primary data-[state=checked]:text-white data-[state=checked]:border-primary"
          />
        </div>

        <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-muted">
          <img
            src={urlImage + item.picture}
            alt={item.name}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>

        <div className="flex flex-1 flex-col gap-2 min-w-0">
          <div className="flex flex-col gap-1 pr-6">
            <span className="font-medium text-text_primary leading-tight line-clamp-2">
              {item.name}
            </span>
            {item.selectedOptions && item.selectedOptions.length > 0 && (
              <span className="text-xs text-text_primary">
                {item.selectedOptions?.map((item) => (
                  <span key={item.optionId}>
                    {item.name}
                  </span>
                ))}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="font-medium text-text_primary">
              {formatPrice(item.priceBase)}
            </span>
            {hasDiscount && (
              <span className="text-xs text-text_primary line-through">
                {formatPrice(item.marketPrice)}
              </span>
            )}
          </div>

          <div className="md:flex flex-col justify-start items-center md:justify-between mt-auto">
            <Quantity
              quantity={item.quantity}
              size="small"
              onHandleDecrease={handleDecrease}
              onHandleIncrease={handleIncrease}
              disabled={updating || removing}
            />
            <span className="font-semibold text-text_primary">
              {formatPrice(item.totalPrice)}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

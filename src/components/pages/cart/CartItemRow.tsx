import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ICartProduct } from "@/interfaces/model/ICart.interface";
import { Checkbox } from "@/components/ui/checkbox";
import { formatPrice } from "@/lib/common.until";
import { urlImage, brand } from "@/constants/values.constant";
import Quantity from "@/components/common/Quantity";
import { useUpdateCart, useRemoveCart } from "@/features/cart.feature";
import { DeleteItem } from "@/components/pages/cart/DeleteItem";

interface CartItemRowProps {
  item: ICartProduct;
  isSelected: boolean;
  onToggleSelect: (id: number) => void;
}

export function CartItemRow({
  item,
  isSelected,
  onToggleSelect,
}: CartItemRowProps) {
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

  const handleRemove = () => {
    if (removing) return;
    removeCart({ items: [{ cartId: item.id, brand }] });
  };

  const hasDiscount = item.marketPrice > item.priceBase;

  return (
    <tr className="border-b border-border">
      <td className="py-4 pr-2">
        <Checkbox
          checked={isSelected}
          onCheckedChange={() => onToggleSelect(item.id)}
          aria-label={`Chọn ${item.name}`}
          className="data-[state=checked]:bg-primary data-[state=checked]:text-white data-[state=checked]:border-primary"
        />
      </td>

      <DeleteItem item={item} onRemove={handleRemove} processing={removing} />

      <td className="py-4 pr-4">
        <div className="relative size-16 overflow-hidden rounded-lg bg-muted">
          <img
            src={urlImage + item.picture}
            alt={item.name}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      </td>

      <td className="py-4 pr-4">
        <div className="flex flex-col gap-1">
          <span className="font-medium text-text_primary leading-tight">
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
      </td>

      <td className="py-4 pr-4 text-right">
        <div className="flex flex-col items-end gap-0.5">
          <span className="font-medium text-text_primary">
            {formatPrice(item.priceBase)}
          </span>
          {hasDiscount && (
            <span className="text-xs text-text_primary line-through">
              {formatPrice(item.marketPrice)}
            </span>
          )}
        </div>
      </td>

      <td className="py-4 pr-4">
        <div className="flex items-center justify-center">
          <Quantity
            quantity={item.quantity}
            size="small"
            onHandleDecrease={handleDecrease}
            onHandleIncrease={handleIncrease}
            disabled={updating || removing}
          />
        </div>
      </td>

      <td className="py-4 text-right">
        <span className="font-semibold text-text_primary">
          {formatPrice(item.totalPrice)}
        </span>
      </td>
    </tr>
  );
}

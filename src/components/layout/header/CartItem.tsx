import { memo } from "react";
import Quantity from "@/components/common/Quantity";
import { urlImage } from "@/constants/values.constant";
import { ICartProduct } from "@/interfaces/model/ICart.interface";
import { formatPrice } from "@/lib/common.until";
import { Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

type CartItemProps = {
    items: ICartProduct[];
    index: number;
    disabled?: boolean;
    onUpdateQuantity: (id: number, quantity: number) => void;
    onRemove: (id: number) => void;
};

const CartItem = memo(function CartItem({
    items,
    index,
    disabled = false,
    onUpdateQuantity,
    onRemove,
}: CartItemProps) {
    const primaryItem = items[0];
    const hasMultipleOptions = items.length > 1;

    if (!primaryItem) return null;

    const getOptionLabel = (cartItem: ICartProduct) => {
        if (!cartItem.selectedOptions?.length) return "Sản phẩm tiêu chuẩn";
        return cartItem.selectedOptions.map((option) => option.name).join(" | ");
    };

    const renderActions = (cartItem: ICartProduct) => (
        <>
            <div className="flex items-center mt-3 gap-2">
                <Quantity
                    quantity={cartItem.quantity}
                    size="small"
                    onHandleDecrease={() => onUpdateQuantity(cartItem.id, cartItem.quantity - 1)}
                    onHandleIncrease={() => onUpdateQuantity(cartItem.id, cartItem.quantity + 1)}
                    disabled={disabled}
                />

                <button
                    type="button"
                    onClick={() => onRemove(cartItem.id)}
                    disabled={disabled}
                    className="text-red-600 hover:text-red-700 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center p-1"
                    aria-label={`Xóa ${cartItem.name}`}
                >
                    <Trash2 className="size-4" />
                </button>
            </div>

            <p className="mt-2 text-base font-extrabold text-primary">
                Đơn giá: {formatPrice(cartItem.priceBase)}
            </p>
        </>
    );

    return (
        <div className="flex gap-3 rounded-xl border border-border/70 p-3">
            <div className="relative w-20 h-20 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                <img
                    src={urlImage + primaryItem.picture}
                    alt={primaryItem.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                />
                <span className="absolute top-0 right-0 bg-primary text-white text-[10px] font-semibold px-1.5 py-0.5 rounded-bl-md">
                    {index + 1}
                </span>
            </div>

            <div className="flex-1 min-w-0">
                <div className="flex items-start gap-2">
                    <Link
                        to={`/san-pham/${primaryItem.slug}`}
                        className="text-sm font-semibold text-text_primary line-clamp-2 leading-tight hover:text-primary"
                    >
                        {primaryItem.name}
                    </Link>
                </div>

                {hasMultipleOptions ? (
                    <div className="mt-2 space-y-3">
                        {items.map((cartItem, optionIndex) => (
                            <div
                                key={cartItem.id}
                                className={optionIndex > 0 ? "pt-3 border-t border-border/60" : ""}
                            >
                                <div className="text-xs text-text_primary/70 line-clamp-2">
                                    {getOptionLabel(cartItem)}
                                </div>
                                {renderActions(cartItem)}
                            </div>
                        ))}
                    </div>
                ) : (
                    <>
                        <div className="text-xs text-text_primary/70 mt-1 line-clamp-1">
                            {getOptionLabel(primaryItem)}
                        </div>
                        {renderActions(primaryItem)}
                    </>
                )}
            </div>
        </div>
    );
});

export default CartItem;

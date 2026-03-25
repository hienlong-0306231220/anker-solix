import { Loader2, X, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'

import { ICartProduct } from '@/interfaces/model/ICart.interface'
import { formatPrice } from '@/lib/common.until'
import { urlImage } from '@/constants/values.constant'

interface CartSummaryProps {
    onCheckout: () => void
    selectedCount: number
    selectedTotal: { totalItems: number; totalAmount: number }
    selectedItems: ICartProduct[]
    onRemoveItem: (id: number) => void
    isProcessing?: boolean
}

export function CartSummary({
    onCheckout,
    selectedCount,
    selectedTotal,
    selectedItems,
    onRemoveItem,
    isProcessing = false,
}: CartSummaryProps) {
    const hasSelection = selectedCount > 0
    const disabled = !hasSelection || isProcessing

    return (
        <div className="flex flex-col gap-4 sticky top-4">
            {/* Selected Products List */}
            <Card>
                <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center justify-between">
                        <span>Sản phẩm đã chọn</span>
                        <span className="text-sm font-normal text-text_primary">
                            {selectedCount} sản phẩm
                        </span>
                    </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                    {hasSelection ? (
                        <ScrollArea className="max-h-[280px] pr-3">
                            <div className="flex flex-col gap-3">
                                {selectedItems.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex gap-3 py-2 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                                    >
                                        {/* Product Image */}
                                        <div className="relative size-14 shrink-0 overflow-hidden rounded-md bg-background">
                                            <img
                                                src={urlImage + item.picture}
                                                alt={item.name}
                                                className="absolute inset-0 h-full w-full object-cover"
                                                loading="lazy"
                                            />
                                        </div>

                                        {/* Product Info */}
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-text_primary line-clamp-1">
                                                {item.name}
                                            </p>
                                            {item.selectedOptions && item.selectedOptions.length > 0 && (
                                                <span className="text-xs text-text_primary">
                                                    {item.selectedOptions?.map((item) => (
                                                        <span key={item.optionId}>
                                                            {item.name}
                                                        </span>
                                                    ))}
                                                </span>
                                            )}
                                            <div className="flex items-center justify-between mt-1">
                                                <span className="text-xs text-text_primary">
                                                    Số lượng: {item.quantity}
                                                </span>
                                                <span className="text-sm font-medium text-[#3a85c9]">
                                                    {formatPrice(item.totalPrice)}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Remove Button */}
                                        <button
                                            type="button"
                                            onClick={() => onRemoveItem(item.id)}
                                            className="self-start p-1 rounded-full hover:bg-background transition-colors text-text_primary hover:text-destructive"
                                            aria-label={`Bỏ chọn ${item.name}`}
                                        >
                                            <X className="size-4" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </ScrollArea>
                    ) : (
                        <div className="py-8 text-center text-text_primary text-sm">
                            Chưa có sản phẩm nào được chọn
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Cart Totals */}
            <Card>
                <CardHeader className="pb-4">
                    <CardTitle className="text-lg">Cộng Giỏ Hàng</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                    {/* Selected Count */}
                    <div className="flex items-center justify-between">
                        <span className="text-text_primary">Đã chọn</span>
                        <span className="font-medium">
                            {selectedCount} sản phẩm ({selectedTotal.totalItems} món)
                        </span>
                    </div>

                    {/* Subtotal Row */}
                    <div className="flex items-center justify-between">
                        <span className="text-text_primary">Tạm tính</span>
                        <span className="font-medium">{formatPrice(selectedTotal.totalAmount)}</span>
                    </div>

                    <Separator />

                    {/* Total Row */}
                    <div className="flex items-center justify-between">
                        <span className="font-semibold text-text_primary">Tổng</span>
                        <span className="text-lg font-bold text-text_primary">
                            {formatPrice(selectedTotal.totalAmount)}
                        </span>
                    </div>

                    {/* Checkout Button */}
                    <Button
                        onClick={onCheckout}
                        disabled={disabled}
                        className="w-full mt-4 h-12 text-base font-semibold shadow-md active:scale-[0.98] transition-all bg-primary hover:bg-primary/90 text-white"
                        aria-label="tiến hành thanh toán"
                    >
                        {isProcessing ? (
                            <>
                                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                Đang xử lý...
                            </>
                        ) : (
                            <span className="flex items-center justify-center gap-2">
                                {hasSelection ? (
                                    <>
                                        Thanh toán ngay ({selectedCount}) <ArrowRight className="size-5" />
                                    </>
                                ) : (
                                    'Chọn sản phẩm để thanh toán'
                                )}
                            </span>
                        )}
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}

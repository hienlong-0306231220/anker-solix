import { memo } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { urlImage } from "@/constants/values.constant";
import { checkMarketPrice, formatPrice } from "@/lib/common.until";
import { Heart, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuthStore } from "@/stores/auth.store";
import { Button } from "@/components/ui/button";
import { useWishlist } from "@/features/wishlist.feature";

type Props = {
    iconColor?: string;
};

function WishlistTooltip({ iconColor = "currentColor" }: Props) {
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const { data: wishlistData } = useWishlist();

    // Chỉ lấy items khi đã đăng nhập, tránh hiển thị cache cũ sau khi logout
    const items = isAuthenticated ? (wishlistData?.data?.items ?? []) : [];
    const count = items.length;

    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <Link
                    to={isAuthenticated ? "/tai-khoan/san-pham-yeu-thich" : "/dang-nhap"}
                    aria-label="Sản phẩm yêu thích"
                    className="relative p-1 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-transform hover:scale-105"
                >
                    <Heart color={iconColor} strokeWidth={2} />
                    {count > 0 && (
                        <span className="absolute -top-1 -right-1 rounded-full bg-gradient-to-br from-[#3a85c9] to-[#2968a8] text-white text-[11px] font-semibold px-1.5 min-w-[18px] h-[18px] flex items-center justify-center shadow-md">
                            {count > 99 ? "99+" : count}
                        </span>
                    )}
                </Link>
            </TooltipTrigger>

            <TooltipContent
                side="bottom"
                align="center"
                className="w-96 p-0 bg-white border border-gray-200 shadow-xl overflow-hidden"
            >
                {!isAuthenticated ? (
                    <div className="flex flex-col items-center justify-center py-6 px-4">
                        <p className="text-sm font-medium text-gray-700 mb-3">Vui lòng đăng nhập để xem sản phẩm yêu thích</p>
                        <Link to="/dang-nhap">
                            <Button className="h-9 px-6 bg-gradient-to-r from-[#3a85c9] to-[#2968a8] hover:from-[#2968a8] hover:to-[#1f5380] text-white">
                                Đăng nhập ngay
                            </Button>
                        </Link>
                    </div>
                ) : count > 0 ? (
                    <div className="flex flex-col">
                        {/* Header */}
                        <div className="bg-gradient-to-r from-[#3a85c9] to-[#2968a8] px-4 py-3 text-white">
                            <p className="text-sm font-semibold">Sản phẩm yêu thích</p>
                            <p className="text-xs opacity-90 mt-0.5">{count} sản phẩm</p>
                        </div>

                        {/* Items List */}
                        <div className="max-h-72 overflow-y-auto px-3 py-2 space-y-2">
                            {items.map((item) => (
                                <Link
                                    key={item.id}
                                    to={`/san-pham/${item.product.url}`}
                                    className="flex gap-3 p-2 rounded-lg hover:bg-blue-50 transition-colors border border-transparent hover:border-blue-100"
                                >
                                    <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0 border border-gray-200">
                                        <img
                                            src={item.product.picture}
                                            alt={item.product.name}
                                            className="w-full h-full object-cover"
                                            loading="lazy"
                                        />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-gray-800 line-clamp-2 leading-tight mb-1">
                                            {item.product.name}
                                        </p>

                                        {/* Price Display */}
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm font-bold text-[#3a85c9]">
                                                {formatPrice(item.product.priceBase)}
                                            </span>

                                            {checkMarketPrice(item.product.priceBase, item.product.marketPrice) && (
                                                <s className="text-gray-400 text-xs">
                                                    {formatPrice(item.product.marketPrice)}
                                                </s>
                                            )}
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        {/* Footer */}
                        <div className="border-t border-gray-200 px-4 py-3 bg-gray-50">
                            <Link
                                to="/tai-khoan/san-pham-yeu-thich"
                                className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-[#3a85c9] to-[#2968a8] text-white font-semibold py-2.5 rounded-lg hover:shadow-lg transition-all hover:from-[#2968a8] hover:to-[#1f5380] group"
                            >
                                <span className="text-sm">Xem tất cả</span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-8 px-4">
                        <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-3">
                            <Heart className="w-10 h-10 text-[#3a85c9]" strokeWidth={1.5} />
                        </div>
                        <p className="text-sm font-medium text-gray-700 mb-1">Chưa có sản phẩm yêu thích</p>
                        <p className="text-xs text-gray-500 text-center">Hãy thêm sản phẩm vào danh sách yêu thích nhé!</p>
                    </div>
                )}
            </TooltipContent>
        </Tooltip>
    );
}

export const RenderWishlistTooltip = memo(WishlistTooltip);

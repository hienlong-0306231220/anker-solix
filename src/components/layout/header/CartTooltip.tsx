import { memo } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { urlImage } from "@/constants/values.constant";
import { ICart } from "@/interfaces/model/ICart.interface";
import { checkMarketPrice, formatPrice } from "@/lib/common.until";
import { ShoppingCart, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuthStore } from "@/stores/auth.store";
import { Button } from "@/components/ui/button";

type Props = {
  data: ICart;
  iconColor?: string;
};

function CartTooltip({ data, iconColor = "currentColor" }: Props) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const count = data?.items?.length;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Link
          to={isAuthenticated ? "/gio-hang" : "/dang-nhap"}
          aria-label="Giỏ hàng"
          className="relative p-1 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-transform hover:scale-105"
        >
          <ShoppingCart color={iconColor} strokeWidth={2} />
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
            <p className="text-sm font-medium text-gray-700 mb-3">Vui lòng đăng nhập để xem giỏ hàng</p>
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
              <p className="text-sm font-semibold">Giỏ hàng của bạn</p>
              <p className="text-xs opacity-90 mt-0.5">{count} sản phẩm</p>
            </div>

            {/* Items List */}
            <div className="max-h-72 overflow-y-auto px-3 py-2 space-y-2">
              {data?.items?.map((item) => (
                <Link
                  key={item.id}
                  to={`/san-pham/${item.slug}`}
                  className="flex gap-3 p-2 rounded-lg hover:bg-blue-50 transition-colors border border-transparent hover:border-blue-100"
                >
                  <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0 border border-gray-200">
                    <img
                      src={urlImage + item.picture}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 line-clamp-2 leading-tight mb-1">
                      {item.name}
                    </p>

                    {/* Price Display */}
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-bold text-[#3a85c9]">
                        {formatPrice(item.priceBase)}
                      </span>

                      {checkMarketPrice(item.priceBase, item.marketPrice) && (
                        <>
                          <s className="text-gray-400 text-xs">
                            {formatPrice(item.marketPrice)}
                          </s>

                        </>
                      )}
                    </div>

                    {/* Quantity and Total */}
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-gray-500">
                        Số lượng: <span className="font-medium text-gray-700">{item.quantity}</span>
                      </p>
                      <p className="text-xs font-semibold text-gray-700">
                        {formatPrice(item.totalPrice)}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Footer */}
            <div className="border-t border-gray-200 px-4 py-3 bg-gray-50">
              <Link
                to="/gio-hang"
                className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-[#3a85c9] to-[#2968a8] text-white font-semibold py-2.5 rounded-lg hover:shadow-lg transition-all hover:from-[#2968a8] hover:to-[#1f5380] group"
              >
                <span className="text-sm">Xem giỏ hàng</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-8 px-4">
            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-3">
              <ShoppingCart className="w-10 h-10 text-[#3a85c9]" strokeWidth={1.5} />
            </div>
            <p className="text-sm font-medium text-gray-700 mb-1">Giỏ hàng trống</p>
            <p className="text-xs text-gray-500 text-center">Hãy thêm sản phẩm vào giỏ hàng nhé!</p>
          </div>
        )}
      </TooltipContent>
    </Tooltip>
  );
}

export const RenderCartTooltip = memo(CartTooltip);
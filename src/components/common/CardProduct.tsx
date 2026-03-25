import { IProductBase } from "@/interfaces/model/IProduct.interface";
import {
  calcDiscountPercentage,
  getMarketPrice,
  getPrice,
} from "@/lib/common.until";
import { Link } from "react-router-dom";

interface CardProductProps {
  product: IProductBase;
}

export default function CardProduct({ product }: CardProductProps) {
  return (
    <Link
      to={`/san-pham/${product.url}`}
      className="
        block p-3 md:p-4 bg-white shadow-md rounded-lg
        transition
        hover:ring-1 hover:ring-primary/20 hover:bg-primary/[0.03]
        group
      "
    >
      {/* Image */}
      <div className="flex items-center justify-center relative">
        {/* Mobile Discount Badge Overlay */}
        {product.marketPrice !== undefined &&
          calcDiscountPercentage(product.priceBase, product.marketPrice) >
          0 && (
            <span
              className="
                absolute top-0 right-0
                flex items-center justify-center
                px-1.5 py-0.5
                text-[10px] font-bold text-white
                bg-primary rounded-bl-lg rounded-tr-lg
                md:hidden
              "
            >
              -
              {calcDiscountPercentage(product.priceBase, product.marketPrice)}%
            </span>
          )}
        <div className=" w-32 h-32 md:w-40 md:h-40 overflow-hidden bg-gray-100 rounded-full">
          <img
            src={product.picture}
            loading="lazy"
            alt={product.name}
            className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </div>

      {/* Name */}
      <h3 className="mt-4 text-sm md:text-base font-semibold text-text_primary h-10 md:h-12 line-clamp-2">
        {product.name}
      </h3>

      {/* Price */}
      <div className="flex items-center justify-center gap-2 mt-2">
        {product.stock ? (
          <div className="flex flex-wrap items-baseline justify-between gap-1 md:gap-3 mt-3">
            {/* Left: price + market price */}
            <div className="min-w-0">
              <div className="flex items-baseline gap-2">
                <span className="text-sm md:text-base font-semibold text-primary">
                  {getPrice(product)}
                </span>

                {getMarketPrice(product) && (
                  <s className="text-text_primary text-[10px] md:text-xs">
                    {getMarketPrice(product)}
                  </s>
                )}
              </div>
            </div>

            {/* Right: discount badge */}
            {product.marketPrice !== undefined &&
              calcDiscountPercentage(product.priceBase, product.marketPrice) >
              0 && (
                <span
                  className="
                    hidden md:inline-flex
                    shrink-0 rounded-md px-2 py-1
                    text-xs font-semibold
                    text-primary
                    bg-primary/10"
                >
                  -
                  {calcDiscountPercentage(
                    product.priceBase,
                    product.marketPrice,
                  )}
                  %
                </span>
              )}
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between mt-3 gap-1 md:gap-2 w-full">
            <span className="whitespace-nowrap inline-flex items-center px-1.5 py-0.5 md:px-2 md:py-1 text-xs md:text-sm font-semibold rounded-md text-primary bg-primary/10">
              Liên hệ
            </span>
            <span className="text-[10px] md:text-xs text-text_primary text-right leading-tight min-w-0 flex-1">
              Hết hàng / báo giá
            </span>
          </div>
        )}
      </div>
    </Link>
  );
}

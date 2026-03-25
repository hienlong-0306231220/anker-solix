import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { useSearchProducts } from "@/features/product.feature";
import { ISearchProduct } from "@/interfaces/model/IProduct.interface";
import { Loader2, Search, ShoppingBag } from "lucide-react";
import {
  calcDiscountPercentage,
  getMarketPrice,
  getPrice,
} from "@/lib/common.until";
import { urlImage } from "@/constants/values.constant";

import { cn } from "@/lib/utils";

interface InputSearchProps {
  isTransparent?: boolean;
  className?: string;
  onResultClick?: () => void;
}

export default function InputSearch({ isTransparent = true, className, onResultClick }: InputSearchProps) {
  const [keyword, setKeyword] = useState("");
  const [debouncedKeyword, setDebouncedKeyword] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  const PRIMARY = "#3a85c9";

  useEffect(() => {
    const timeoutId = window.setTimeout(
      () => setDebouncedKeyword(keyword.trim()),
      300,
    );
    return () => window.clearTimeout(timeoutId);
  }, [keyword]);

  useEffect(() => {
    if (!keyword.trim()) setIsOpen(false);
  }, [keyword]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const {
    data: searchResponse,
    isFetching,
    isError,
  } = useSearchProducts(debouncedKeyword);

  const results = useMemo<ISearchProduct[]>(
    () => searchResponse?.data ?? [],
    [searchResponse],
  );

  const shouldShowDropdown = isOpen && keyword.trim().length > 0;

  return (
    <div className={cn("relative pb-1", className)} ref={wrapperRef}>
      <div className="relative w-full">
        <Input
          type="text"
          placeholder="Tìm kiếm sản phẩm"
          value={keyword}
          onFocus={() => keyword.trim() && setIsOpen(true)}
          onChange={(event) => {
            setKeyword(event.target.value);
            setIsOpen(true);
          }}
          className={cn(
            "pl-4 pr-10 py-2 bg-transparent border-0 border-b rounded-none focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none transition-colors",
            isTransparent
              ? "border-white/80 text-white placeholder:text-white/70 focus-visible:border-white/80"
              : "border-gray-300 text-gray-900 placeholder:text-gray-500 focus-visible:border-primary"
          )}
        />
        <Search
          className={cn(
            "absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 pointer-events-none transition-colors",
            isTransparent ? "text-white/80" : "text-gray-500"
          )}
        />
      </div>

      {shouldShowDropdown && (
        <div className="absolute top-full left-0 right-0 pt-2 z-50">
          <div className="w-full bg-white px-3 py-3 rounded-sm shadow-lg border border-black/5">
            <div className="border-b border-gray-200 pb-1 flex items-center justify-between gap-2">
              <span className="text-base font-semibold text-gray-900">
                Tìm kiếm sản phẩm
              </span>

              {isFetching && (
                <Loader2 className="h-4 w-4 animate-spin text-primary" />
              )}
            </div>

            {isError ? (
              <div className="py-6 text-center text-sm text-red-600">
                Không thể tải kết quả vui lòng thử lại
              </div>
            ) : isFetching && results.length === 0 ? (
              <div className="py-6 text-center text-sm text-gray-600">
                Đang tìm kiếm...
              </div>
            ) : results.length > 0 ? (
              <div className="divide-y divide-gray-100 max-h-80 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 hover:scrollbar-thumb-gray-400">
                {results.map((item) => {
                  const discount =
                    item.marketPrice !== undefined
                      ? calcDiscountPercentage(item.priceBase, item.marketPrice)
                      : 0;

                  return (
                    <Link
                      to={"/san-pham/" + item.url}
                      key={item.id}
                      className="flex items-center gap-3 py-2 hover:bg-slate-50 transition-colors"
                      onClick={() => {
                        setIsOpen(false);
                        onResultClick?.();
                      }}
                    >
                      <img
                        src={urlImage + item.picture}
                        alt={item.name}
                        className="h-16 w-16 rounded-sm object-cover bg-slate-100"
                      />

                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-900 line-clamp-1">
                          {item.name}
                        </p>

                        {item.stock ? (
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex flex-col">
                              <div>
                                <span className="font-semibold text-primary text-xs md:text-base lg:text-sm">
                                  {getPrice(item)}
                                </span>
                              </div>

                              {getMarketPrice(item) && (
                                <s className="text-gray-400 text-[11px] md:text-xs">
                                  {getMarketPrice(item)}
                                </s>
                              )}
                            </div>

                            {discount > 0 && (
                              <span
                                className="
                                  h-fit font-semibold rounded-sm bg-red-600 text-white
                                  px-1 py-[2px]
                                  text-[10px] md:text-xs
                                "
                              >
                                {-discount}%
                              </span>
                            )}
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-sm text-primary opacity-85">
                              Liên hệ
                            </span>
                          </div>
                        )}
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-6 text-center gap-2">
                <ShoppingBag
                  strokeWidth={1.2}
                  className="h-12 w-12"
                  style={{ color: PRIMARY, opacity: 0.7 }}
                />
                <span className="text-base font-medium text-gray-700">
                  Nhập tên sản phẩm, hãng hoặc model
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

import { useState, useEffect, useRef, useCallback, memo } from "react";
import { useDebounce } from "@/hooks/useDebounce";

interface PriceRangeFilterProps {
  minPriceLimit?: number;
  maxPriceLimit?: number;
  /** Current min price value from URL params */
  minPrice?: number;
  /** Current max price value from URL params */
  maxPrice?: number;
  /** Callback khi giá thay đổi (đã debounce) */
  onPriceChange?: (minPrice?: number, maxPrice?: number) => void;
}

/** Format price to VND currency */
const formatPrice = (value: number) =>
  new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(value);

const PriceRangeFilter = memo(function PriceRangeFilter({
  minPriceLimit = 0,
  maxPriceLimit = 100000000, // 100 triệu
  minPrice: initialMinPrice,
  maxPrice: initialMaxPrice,
  onPriceChange,
}: PriceRangeFilterProps) {
  // Local state cho slider - sử dụng giá trị từ props hoặc default
  const [localMinPrice, setLocalMinPrice] = useState(
    initialMinPrice ?? minPriceLimit
  );
  const [localMaxPrice, setLocalMaxPrice] = useState(
    initialMaxPrice ?? maxPriceLimit
  );

  // Debounce values để tránh gọi API quá nhiều
  const debouncedMinPrice = useDebounce(localMinPrice, 500);
  const debouncedMaxPrice = useDebounce(localMaxPrice, 500);

  // Refs để track last synced values và tránh infinite loop
  const isInitialMount = useRef(true);
  const lastSyncedMin = useRef(initialMinPrice);
  const lastSyncedMax = useRef(initialMaxPrice);

  // Sync giá trị từ URL params khi thay đổi từ bên ngoài (reset, back button)
  useEffect(() => {
    // Chỉ sync nếu giá trị URL khác với last synced
    if (
      initialMinPrice !== lastSyncedMin.current ||
      initialMaxPrice !== lastSyncedMax.current
    ) {
      if (initialMinPrice !== undefined) {
        setLocalMinPrice(initialMinPrice);
      } else {
        setLocalMinPrice(minPriceLimit);
      }
      if (initialMaxPrice !== undefined) {
        setLocalMaxPrice(initialMaxPrice);
      } else {
        setLocalMaxPrice(maxPriceLimit);
      }
      lastSyncedMin.current = initialMinPrice;
      lastSyncedMax.current = initialMaxPrice;
    }
  }, [initialMinPrice, initialMaxPrice, minPriceLimit, maxPriceLimit]);

  // Gọi callback khi debounced values thay đổi
  useEffect(() => {
    // Skip lần mount đầu tiên
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    if (!onPriceChange) return;

    // Chỉ gọi callback nếu giá trị khác với giới hạn mặc định
    const min =
      debouncedMinPrice > minPriceLimit ? debouncedMinPrice : undefined;
    const max =
      debouncedMaxPrice < maxPriceLimit ? debouncedMaxPrice : undefined;

    // Chỉ gọi nếu giá trị khác với last synced
    if (min !== lastSyncedMin.current || max !== lastSyncedMax.current) {
      lastSyncedMin.current = min;
      lastSyncedMax.current = max;
      onPriceChange(min, max);
    }
  }, [debouncedMinPrice, debouncedMaxPrice]); // eslint-disable-line react-hooks/exhaustive-deps

  // Stable handlers with useCallback
  const handleMinChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.min(Number(e.target.value), localMaxPrice - 1000000); // Gap tối thiểu 1 triệu
    setLocalMinPrice(value);
  }, [localMaxPrice]);

  const handleMaxChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(Number(e.target.value), localMinPrice + 1000000); // Gap tối thiểu 1 triệu
    setLocalMaxPrice(value);
  }, [localMinPrice]);

  // Reset về giá trị mặc định
  const handleReset = useCallback(() => {
    setLocalMinPrice(minPriceLimit);
    setLocalMaxPrice(maxPriceLimit);
  }, [minPriceLimit, maxPriceLimit]);

  const minPercent =
    ((localMinPrice - minPriceLimit) / (maxPriceLimit - minPriceLimit)) * 100;
  const maxPercent =
    ((localMaxPrice - minPriceLimit) / (maxPriceLimit - minPriceLimit)) * 100;

  // Kiểm tra xem có đang filter giá không
  const isFiltering =
    localMinPrice > minPriceLimit || localMaxPrice < maxPriceLimit;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-lg text-text_primary uppercase tracking-wide">
          Giá
        </h3>
        {isFiltering && (
          <button
            onClick={handleReset}
            className="text-sm text-primary hover:underline"
          >
            Xóa bộ lọc
          </button>
        )}
      </div>
      <div className="flex flex-col gap-4">
        {/* Dual Range Slider */}
        <div className="relative h-2 mt-4">
          {/* Track Background */}
          <div className="absolute inset-0 rounded bg-gray-200"></div>

          {/* Active Track (between thumbs) */}
          <div
            className="absolute h-full rounded bg-primary"
            style={{
              left: `${minPercent}%`,
              width: `${maxPercent - minPercent}%`,
            }}
          ></div>

          {/* Min Thumb */}
          <input
            id="price-range-min"
            name="min_price"
            type="range"
            min={minPriceLimit}
            max={maxPriceLimit}
            value={localMinPrice}
            onChange={handleMinChange}
            className="absolute w-full h-2 appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:hover:scale-110 [&::-webkit-slider-thumb]:transition-transform [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-primary [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:border-0"
            style={{ zIndex: localMinPrice > maxPriceLimit - 1000000 ? 5 : 3 }}
          />

          {/* Max Thumb */}
          <input
            id="price-range-max"
            name="max_price"
            type="range"
            min={minPriceLimit}
            max={maxPriceLimit}
            value={localMaxPrice}
            onChange={handleMaxChange}
            className="absolute w-full h-2 appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:hover:scale-110 [&::-webkit-slider-thumb]:transition-transform [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-primary [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:border-0"
            style={{ zIndex: 4 }}
          />
        </div>

        {/* Price Display */}
        <div className="flex flex-col gap-3">
          <div className="text-text_primary text-sm">
            Khoảng giá:{" "}
            <span className="text-text_primary font-medium">
              {formatPrice(localMinPrice)} — {formatPrice(localMaxPrice)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
});

export default PriceRangeFilter;

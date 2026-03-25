import React, { useState, useEffect, useRef } from "react";
import { X, Search } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import PriceRangeFilter from "@/components/pages/product/PriceRangeFilter";
import { ICategory } from "@/interfaces/model/IBrand.interface";
import type { IShopFilterParams } from "@/interfaces/model/IProduct.interface";
import { useDebounce } from "@/hooks/useDebounce";

interface ShopSidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
  isMobile?: boolean;
  categories?: ICategory[];
  isLoading?: boolean;
  /** Current filter params from URL */
  currentFilters?: IShopFilterParams;
  /** Callback khi filter thay đổi */
  onFilterChange?: (updates: Partial<IShopFilterParams>) => void;
  /** Callback reset tất cả filters */
  onResetFilters?: () => void;
}

const ShopSidebar: React.FC<ShopSidebarProps> = ({
  isOpen = false,
  onClose,
  isMobile = false,
  categories = [],
  isLoading = false,
  currentFilters,
  onFilterChange,
  onResetFilters,
}) => {
  // Local state cho search input với debounce
  const [searchInput, setSearchInput] = useState(currentFilters?.keyword || "");
  const debouncedSearch = useDebounce(searchInput, 700);

  // Ref để track nếu đang sync từ URL (tránh loop)
  const isInitialMount = useRef(true);
  const lastSyncedKeyword = useRef(currentFilters?.keyword);

  // Sync debounced search lên URL - chỉ khi giá trị thực sự khác
  useEffect(() => {
    // Skip lần mount đầu tiên
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    // Chỉ gọi onFilterChange khi debouncedSearch khác với giá trị hiện tại trên URL
    const currentKeyword = currentFilters?.keyword || "";
    const newKeyword = debouncedSearch || "";

    if (newKeyword !== currentKeyword && onFilterChange) {
      lastSyncedKeyword.current = newKeyword || undefined;
      onFilterChange({ keyword: newKeyword || undefined });
    }
  }, [debouncedSearch]); // eslint-disable-line react-hooks/exhaustive-deps

  // Sync khi URL thay đổi từ bên ngoài (ví dụ: user reset filter, back button)
  useEffect(() => {
    const urlKeyword = currentFilters?.keyword || "";
    // Chỉ sync nếu URL thay đổi từ nguồn khác (không phải từ debounce của chúng ta)
    if (urlKeyword !== lastSyncedKeyword.current && urlKeyword !== searchInput) {
      setSearchInput(urlKeyword);
      lastSyncedKeyword.current = urlKeyword || undefined;
    }
  }, [currentFilters?.keyword]); // eslint-disable-line react-hooks/exhaustive-deps

  // Xử lý chọn danh mục - dùng url từ category response
  const handleCategorySelect = (categoryUrl: string) => {
    if (!onFilterChange) return;
    // Nếu đã chọn rồi thì bỏ chọn
    if (currentFilters?.category === categoryUrl) {
      onFilterChange({ category: undefined });
    } else {
      onFilterChange({ category: categoryUrl });
    }
  };

  // Xử lý lọc giá (callback từ PriceRangeFilter)
  const handlePriceChange = (minPrice?: number, maxPrice?: number) => {
    if (!onFilterChange) return;

    // Chỉ gọi nếu giá trị thực sự thay đổi
    if (
      minPrice !== currentFilters?.min_price ||
      maxPrice !== currentFilters?.max_price
    ) {
      onFilterChange({
        min_price: minPrice,
        max_price: maxPrice,
      });
    }
  };

  // Sidebar content as JSX (NOT a function component to avoid unmount/remount issues)
  const sidebarContent = (
    <div className="relative flex flex-col gap-10 bg-white h-full p-6 pt-20 md:p-0 overflow-y-auto md:overflow-visible">

      {/* Search Input with Debounce */}
      <div className="flex flex-col gap-4">
        <h3 className="font-bold text-lg text-text_primary uppercase tracking-wide pb-2">
          Tìm kiếm
        </h3>
        <div className="relative">
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-text_primary">
            <Search size={18} strokeWidth={1.5} />
          </span>

          <input
            id="shop-search-input"
            name="keyword"
            type="text"
            placeholder="Tìm sản phẩm..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            autoComplete="off"
            className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-3 text-sm text-text_primary outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        {/* Categories */}
        <h3 className="font-bold text-lg text-text_primary uppercase tracking-wide pb-2">
          Danh mục
        </h3>
        {isLoading && (
          <div className="text-text_primary text-sm">Đang tải danh mục...</div>
        )}
        {!isLoading && categories.length === 0 && (
          <div className="text-text_primary text-sm">Không có danh mục</div>
        )}
        <ul className="flex flex-col gap-3">
          {categories.map((cat) => {
            const isSelected = currentFilters?.category === cat.url;
            return (
              <li
                key={cat.id}
                className="flex justify-between items-center cursor-pointer transition-colors pb-2"
              >
                <label className="flex items-center gap-3 cursor-pointer hover:text-primary transition-colors">
                  <input
                    id={`category-${cat.id}`}
                    name="category"
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => handleCategorySelect(cat.url)}
                    className="w-4 h-4 accent-primary bg-white cursor-pointer"
                  />
                  <span
                    className={
                      isSelected ? "text-primary font-medium" : "text-text_primary"
                    }
                  >
                    {cat.title}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Price Filter with Debounce */}
      <PriceRangeFilter
        minPrice={currentFilters?.min_price}
        maxPrice={currentFilters?.max_price}
        onPriceChange={handlePriceChange}
      />

      {/* Mobile Close Button - At the bottom */}
      {isMobile && (
        <button
          onClick={onClose}
          className="mt-4 flex items-center justify-center gap-2 w-full py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors shadow-md"
        >
          <X size={18} strokeWidth={2} />
          Đóng bộ lọc
        </button>
      )}
    </div>
  );

  // Mobile: Use motion for smooth slide-in animation
  if (isMobile) {
    return (
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay - Fade in/out */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              onClick={onClose}
            />

            {/* Sidebar Panel - Slide in from left */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="fixed top-0 left-0 h-full w-full bg-white z-50 shadow-2xl md:hidden overflow-y-auto"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    );
  }

  // Desktop: Static sidebar
  return <aside>{sidebarContent}</aside>;
};

export default ShopSidebar;

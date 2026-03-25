import { memo, useCallback, useMemo, useState } from "react";
import {
    SlidersHorizontal,
    ListFilter,
    X,
} from "lucide-react";
import type { IShopFilterParams } from "@/interfaces/model/IProduct.interface";

interface ShopToolbarProps {
    onToggleMobileSidebar?: () => void;
    isDesktopSidebarVisible?: boolean;
    onToggleDesktopSidebar?: () => void;
    hasActiveFilter?: boolean;
    resultCount?: number;
    /** Current filter params from URL */
    currentFilters?: IShopFilterParams;
    /** Callback khi filter thay đổi */
    onFilterChange?: (updates: Partial<IShopFilterParams>) => void;
}

// Sort options matching API sort_by values
const sortOptions = [
    { value: "", label: "Mặc định" },
    { value: "price_asc", label: "Giá tăng dần" },
    { value: "price_desc", label: "Giá giảm dần" },
] as const;

const ShopToolbar = memo(function ShopToolbar({
    onToggleMobileSidebar,
    isDesktopSidebarVisible = true,
    onToggleDesktopSidebar,
    hasActiveFilter = false,
    resultCount = 0,
    currentFilters,
    onFilterChange,
}: ShopToolbarProps) {
    // Get current sort value from URL params
    const selectedSort = currentFilters?.sort_by || "";
    // State for mobile dropdown visibility
    const [isMobileSortOpen, setIsMobileSortOpen] = useState(false);

    // Handle sort change - stable callback
    const handleSortChange = useCallback((value: string) => {
        if (!onFilterChange) return;
        onFilterChange({
            sort_by: (value as "price_asc" | "price_desc") || undefined,
        });
    }, [onFilterChange]);

    // Handle clear all filters - stable callback
    const handleClearFilters = useCallback(() => {
        if (!onFilterChange) return;
        onFilterChange({
            keyword: undefined,
            category: undefined,
            min_price: undefined,
            max_price: undefined,
            sort_by: undefined,
        });
    }, [onFilterChange]);

    // Memoize label lookup to avoid running find() on every render
    const selectedLabel = useMemo(
        () => sortOptions.find((o) => o.value === selectedSort)?.label || "Mặc định",
        [selectedSort]
    );

    return (
        <>
            {/* Mobile Layout - 2 rows */}
            <div className="md:hidden flex flex-col border border-gray-200 mb-6 text-sm">
                {/* Row 1: Controls */}
                <div className="flex items-center">
                    <button
                        onClick={onToggleMobileSidebar}
                        className="flex-1 flex items-center justify-center gap-2 py-3 text-text_primary hover:text-text_primary font-medium border-r border-gray-200 transition-colors"
                    >
                        <span>Hiện thanh bên</span>
                        <SlidersHorizontal size={16} />
                    </button>

                    {/* Sorting Dropdown - Right aligned */}
                    <div className="relative flex-1">
                        <div
                            onClick={() => setIsMobileSortOpen(!isMobileSortOpen)}
                            className="flex items-center justify-center gap-2 py-3 cursor-pointer text-text_primary hover:text-text_primary transition-colors"
                        >
                            <span>{selectedLabel}</span>
                            <ListFilter size={16} />
                        </div>

                        {/* Backdrop to close on click outside */}
                        {isMobileSortOpen && (
                            <div
                                className="fixed inset-0 z-40"
                                onClick={() => setIsMobileSortOpen(false)}
                            />
                        )}

                        {/* Dropdown Menu - Right aligned */}
                        {isMobileSortOpen && (
                            <div className="absolute top-full right-0 bg-white border border-gray-200 shadow-lg z-50 min-w-[160px]">
                                {sortOptions.map((option) => (
                                    <button
                                        key={option.value}
                                        onClick={() => {
                                            handleSortChange(option.value);
                                            setIsMobileSortOpen(false);
                                        }}
                                        className={`w-full text-left px-4 py-2 hover:text-text_primary transition-colors text-sm ${selectedSort === option.value
                                            ? "text-text_primary font-medium"
                                            : "text-text_primary"
                                            }`}
                                    >
                                        {option.label}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Filter Status Row - Below toolbar (Mobile) */}
            <div className="md:hidden flex items-center justify-between mb-4">
                {/* Left: Clear Filter Button - Only show when filter is active */}
                <div>
                    {hasActiveFilter && (
                        <button
                            onClick={handleClearFilters}
                            className="flex items-center gap-2 px-3 py-1.5 text-white bg-primary hover:text-primary hover:bg-white border border-primary rounded transition-colors text-sm"
                        >
                            <X size={14} />
                            <span>Xóa lọc</span>
                        </button>
                    )}
                </div>
                {/* Right: Result Count - Always visible */}
                <span className="text-text_primary text-sm">
                    Hiển thị {resultCount} kết quả
                </span>
            </div>

            {/* Desktop/Tablet Layout - 1 row */}
            <div className="hidden md:flex items-center justify-between border border-gray-200 py-3 mb-6 text-text_primary text-sm">
                {/* Left Side - Sidebar Toggle & Sorting */}
                <div className="flex items-center">
                    {/* Sidebar Toggle Button*/}
                    <button
                        onClick={onToggleDesktopSidebar}
                        className="flex items-center gap-2 px-4 py-1 text-text_primary hover:text-primary font-medium border-r border-gray-200 transition-colors"
                    >
                        <span>
                            {isDesktopSidebarVisible ? "Ẩn thanh bên" : "Hiện thanh bên"}
                        </span>
                        <SlidersHorizontal size={16} />
                    </button>

                    {/* Sorting Dropdown */}
                    <div className="relative group">
                        <div className="flex items-center gap-2 px-4 py-1 cursor-pointer text-text_primary hover:text-primary transition-colors">
                            <span>{selectedLabel}</span>
                            <ListFilter size={16} />
                        </div>

                        {/* Dropdown Menu */}
                        <div className="absolute top-full left-0 bg-white border border-gray-200 shadow-lg z-50 min-w-[180px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                            {sortOptions.map((option) => (
                                <button
                                    key={option.value}
                                    onClick={() => handleSortChange(option.value)}
                                    className={`w-full text-left px-4 py-2 hover:text-primary transition-colors ${selectedSort === option.value
                                        ? "text-primary font-medium"
                                        : "text-text_primary"
                                        }`}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Filter Status Row - Below toolbar (Desktop/Tablet) */}
            <div className="hidden md:flex items-center justify-between mb-4">
                {/* Left: Clear Filter Button - Only show when filter is active */}
                <div>
                    {hasActiveFilter && (
                        <button
                            onClick={handleClearFilters}
                            className="flex items-center gap-2 px-3 py-1.5 text-white bg-primary hover:text-primary hover:bg-white border border-primary rounded transition-colors text-sm"
                        >
                            <X size={14} />
                            <span>Xóa lọc</span>
                        </button>
                    )}
                </div>
                {/* Right: Result Count - Always visible */}
                <span className="text-text_primary text-sm">
                    Hiển thị {resultCount} kết quả
                </span>
            </div>
        </>
    );
});

export default ShopToolbar;

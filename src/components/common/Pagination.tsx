import { memo, useCallback, useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaginationProps {
    currentPage: number;
    lastPage: number;
    onPageChange: (page: number) => void;
}

/**
 * Pagination component theo style Stack Overflow
 * Hiển thị: [Trước] [1] 2 ... 45 [Sau]
 */
const Pagination = memo(function Pagination({
    currentPage,
    lastPage,
    onPageChange,
}: PaginationProps) {
    // Tính toán các trang cần hiển thị - PHẢI gọi trước early return
    const pageNumbers = useMemo(() => {
        // Nếu chỉ có 1 trang, return empty array
        if (lastPage <= 1) return [];

        const pages: (number | "...")[] = [];
        const delta = 1; // Số trang hiển thị xung quanh current page

        // Luôn hiển thị trang 1
        pages.push(1);

        // Tính start và end range xung quanh current page
        const rangeStart = Math.max(2, currentPage - delta);
        const rangeEnd = Math.min(lastPage - 1, currentPage + delta);

        // Ellipsis sau trang 1 nếu cần
        if (rangeStart > 2) {
            pages.push("...");
        }

        // Các trang trong range
        for (let i = rangeStart; i <= rangeEnd; i++) {
            pages.push(i);
        }

        // Ellipsis trước trang cuối nếu cần
        if (rangeEnd < lastPage - 1) {
            pages.push("...");
        }

        // Luôn hiển thị trang cuối (nếu > 1)
        if (lastPage > 1) {
            pages.push(lastPage);
        }

        return pages;
    }, [currentPage, lastPage]);

    const handlePrevious = useCallback(() => {
        if (currentPage > 1) {
            onPageChange(currentPage - 1);
        }
    }, [currentPage, onPageChange]);

    const handleNext = useCallback(() => {
        if (currentPage < lastPage) {
            onPageChange(currentPage + 1);
        }
    }, [currentPage, lastPage, onPageChange]);

    const handlePageClick = useCallback(
        (page: number) => {
            if (page !== currentPage) {
                onPageChange(page);
            }
        },
        [currentPage, onPageChange]
    );

    // Early return SAU khi tất cả hooks đã được gọi
    if (lastPage <= 1) return null;

    // Button styles
    const buttonBaseClass =
        "flex items-center justify-center transition-all duration-200 font-medium rounded-lg border text-sm";

    // Responsive sizes
    const sizeClass = "w-9 h-9 sm:w-10 sm:h-10";

    // Navigation buttons style (Prev/Next)
    const navButtonActive =
        "bg-white text-primary border-primary hover:bg-primary hover:text-white shadow-sm hover:shadow-md";

    // Active page style
    const activePageClass = "bg-primary text-white border-primary shadow-md";

    // Inactive page numbers style
    const inactivePageClass =
        "bg-white text-gray-600 border-gray-200 hover:border-primary hover:text-primary";

    // Disabled button style
    const disabledClass =
        "bg-gray-50 text-gray-300 border-gray-200 cursor-not-allowed opacity-60";

    return (
        <nav
            className="flex items-center justify-center gap-1.5 sm:gap-2 mt-10 mb-6"
            aria-label="Pagination"
        >
            {/* Previous Button */}
            <button
                onClick={handlePrevious}
                disabled={currentPage === 1}
                className={cn(
                    buttonBaseClass,
                    "px-2 sm:px-4",
                    "h-9 sm:h-10 min-w-[36px] sm:min-w-[40px]",
                    currentPage === 1 ? disabledClass : navButtonActive
                )}
                aria-label="Trang trước"
            >
                <ChevronLeft size={18} className={cn(currentPage !== 1 && "text-primary group-hover:text-white")} />
                <span className="hidden md:inline ml-1.5">Trước</span>
            </button>

            {/* Page Numbers */}
            {pageNumbers.map((page, index) =>
                page === "..." ? (
                    <span
                        key={`ellipsis-${index}`}
                        className="flex items-baseline justify-center w-8 sm:w-10 h-9 sm:h-10 text-gray-400 font-bold self-end pb-2"
                    >
                        ...
                    </span>
                ) : (
                    <button
                        key={page}
                        onClick={() => handlePageClick(page)}
                        className={cn(
                            buttonBaseClass,
                            sizeClass,
                            page === currentPage ? activePageClass : inactivePageClass
                        )}
                        aria-current={page === currentPage ? "page" : undefined}
                    >
                        {page}
                    </button>
                )
            )}

            {/* Next Button */}
            <button
                onClick={handleNext}
                disabled={currentPage === lastPage}
                className={cn(
                    buttonBaseClass,
                    "px-2 sm:px-4",
                    "h-9 sm:h-10 min-w-[36px] sm:min-w-[40px]",
                    currentPage === lastPage ? disabledClass : navButtonActive
                )}
                aria-label="Trang sau"
            >
                <span className="hidden md:inline mr-1.5">Sau</span>
                <ChevronRight size={18} className={cn(currentPage !== lastPage && "text-primary group-hover:text-white")} />
            </button>
        </nav>
    );
});

export default Pagination;

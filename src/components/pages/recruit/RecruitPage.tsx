import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { motion } from "framer-motion";
import RecruitList from "@/components/pages/recruit/RecruitList";
import Pagination from "@/components/common/Pagination";
import { useGetAllRecruitments } from "@/features/recruit.feature";
import { useDebounce } from "@/hooks/useDebounce";

export default function RecruitPage() {
    const [searchParams, setSearchParams] = useSearchParams();

    // Get values from URL or default
    const page = Number(searchParams.get("page")) || 1;
    const urlSearch = searchParams.get("search") || "";

    // Local state for input to allow typing
    const [searchTerm, setSearchTerm] = useState(urlSearch);

    // Debounce search term
    const debouncedSearch = useDebounce(searchTerm, 700);

    // Sync debounced search to URL
    useEffect(() => {
        // Only update if value changed to avoid loops
        if (debouncedSearch !== urlSearch) {
            setSearchParams(prev => {
                const newParams = new URLSearchParams(prev);
                if (debouncedSearch) {
                    newParams.set("search", debouncedSearch);
                } else {
                    newParams.delete("search");
                }
                // Reset to page 1 on search change
                newParams.delete("page");
                return newParams;
            });
        }
    }, [debouncedSearch, urlSearch, setSearchParams]);

    // Call API using URL params
    const { data: recruitData, isLoading, isFetching } = useGetAllRecruitments({
        search: urlSearch,
        page: page,
    });

    const recruits = recruitData?.data?.items || [];
    const pagination = recruitData?.data?.meta;

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
    };

    // Handle page change
    const handlePageChange = useCallback((newPage: number) => {
        setSearchParams(prev => {
            const newParams = new URLSearchParams(prev);
            if (newPage > 1) {
                newParams.set("page", String(newPage));
            } else {
                newParams.delete("page");
            }
            return newParams;
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, [setSearchParams]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="max-w-7xl mx-auto px-6 py-12"
        >
            <div className="text-center mb-10">
                <h1 className="text-3xl md:text-4xl font-bold text-[#333] mb-4">
                    Cơ Hội Nghề Nghiệp
                </h1>
                <p className="text-text_primary max-w-2xl mx-auto">
                    Khám phá các vị trí hấp dẫn và gia nhập đội ngũ của chúng tôi để cùng nhau phát triển.
                </p>
            </div>

            {/* Search Bar */}
            <div className="max-w-xl mx-auto mb-12 relative">
                <div className="relative group">
                    <input
                        type="text"
                        placeholder="Tìm kiếm vị trí tuyển dụng..."
                        value={searchTerm}
                        onChange={handleSearchChange}
                        className="w-full pl-12 pr-4 py-3.5 rounded-full border border-gray-200 bg-white focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-300 text-gray-700 shadow-sm hover:shadow-md"
                    />
                    <Search
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors"
                        size={20}
                    />
                </div>
            </div>

            {/* Loading Indicator */}
            {/* {isLoading && (
                <div className="flex justify-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
            )} */}

            {/* Fetching Indicator (for better UX) */}
            {!isLoading && isFetching && (
                <div className="text-center text-sm text-gray-400 mb-4">Đang cập nhật...</div>
            )}

            {/* List */}
            {!isLoading && <RecruitList recruits={recruits} />}

            {/* Pagination settings based on API meta */}
            {!isLoading && pagination && pagination.lastPage > 1 && (
                <div className="mt-8">
                    <Pagination
                        currentPage={pagination.currentPage}
                        lastPage={pagination.lastPage}
                        onPageChange={handlePageChange}
                    />
                </div>
            )}
        </motion.div>
    );
}

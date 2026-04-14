import { useState, useCallback, memo } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Search, ShoppingBag, User, X } from "lucide-react";
import InputSearch from "@/components/common/InputSearch";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth.store";
import { getInitials } from "@/lib/common.until";
import UserPopover from "@/components/layout/header/UserPopover";
import { useAuthLogout } from "@/features/auth.feature";

type NavItem = {
    label: string;
    icon: React.ReactNode;
    href?: string;
    isSearch?: boolean;
};


const NAV_ITEMS: NavItem[] = [
    { label: "Trang chủ", icon: <Home size={22} />, href: "/" },
    { label: "Tìm kiếm", icon: <Search size={22} />, isSearch: true },
    { label: "Sản phẩm", icon: <ShoppingBag size={22} />, href: "/hang-phan-phoi/aqara" },
    { label: "Tài khoản", icon: <User size={22} />, href: "/tai-khoan" },
];

// const TRENDING_KEYWORDS = ["Cà phê", "Nguyên chất", "Rang xay"];

// Memoized NavItem component to prevent unnecessary re-renders
interface NavItemButtonProps {
    item: NavItem;
    isActive: boolean;
    onClick: () => void;
    variant?: "default" | "overlay";
}

const NavItemButton = memo(function NavItemButton({
    item,
    isActive,
    onClick,
    variant = "default"
}: NavItemButtonProps) {
    const baseClass = "flex flex-col items-center gap-1";

    if (item.isSearch) {
        return (
            <button
                onClick={onClick}
                className={cn(
                    baseClass,
                    variant === "overlay"
                        ? "text-coffee-800"
                        : "text-coffee-600 hover:text-coffee-800"
                )}
            >
                {item.icon}
                <span className="text-xs">{item.label}</span>
            </button>
        );
    }

    return (
        <Link
            to={item.href!}
            onClick={onClick}
            className={cn(
                baseClass,
                variant === "overlay"
                    ? isActive ? "text-text_primary" : "text-text_primary/80"
                    : isActive
                        ? "text-text_primary font-medium"
                        : "text-text_primary hover:text-text_primary/80"
            )}
        >
            {item.icon}
            <span className="text-xs">{item.label}</span>
        </Link>
    );
});

export default function BottomNav() {
    const [searchOpen, setSearchOpen] = useState(false);

    const location = useLocation();
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const user = useAuthStore((state) => state.user);
    const { mutate: logout } = useAuthLogout();

    // Stable callbacks to prevent re-renders
    const handleSearchClick = useCallback(() => {
        setSearchOpen(true);
        document.body.classList.add("hide-header");
    }, []);
    const handleCloseSearch = useCallback(() => {
        setSearchOpen(false);
        document.body.classList.remove("hide-header");
    }, []);

    return (
        <>
            {/* Search Overlay */}
            {searchOpen && (
                <div className="fixed inset-0 z-50 bg-white flex flex-col">
                    {/* Close button */}
                    <div className="flex justify-end p-4">
                        <button
                            onClick={handleCloseSearch}
                            className="text-coffee-800 hover:text-coffee-600 p-2"
                            aria-label="Đóng tìm kiếm"
                        >
                            <X size={24} />
                        </button>
                    </div>

                    {/* Search content */}
                    <div className="flex-1 px-6 pt-4">
                        <h2 className="text-xl font-semibold text-coffee-800 text-center mb-8">
                            Tìm kiếm sản phẩm
                        </h2>

                        {/* Search Component */}
                        <div className="mb-8">
                            <InputSearch
                                isTransparent={false}
                                className="w-full max-w-none"
                                onResultClick={handleCloseSearch}
                            />
                        </div>

                        {/* Trending keywords */}
                        {/* <div className="text-center">
                            <span className="text-sm font-semibold text-coffee-800 mr-2">
                                Sản phẩm bán chạy
                            </span>
                            {TRENDING_KEYWORDS.map((keyword, index) => (
                                <Link
                                    key={keyword}
                                    to={`/san-pham?q=${encodeURIComponent(keyword)}`}
                                    onClick={handleCloseSearch}
                                    className="text-sm text-accent-brown hover:underline"
                                >
                                    {keyword}
                                    {index < TRENDING_KEYWORDS.length - 1 && <span className="mx-1"> </span>}
                                </Link>
                            ))}
                        </div> */}
                    </div>

                    {/* Bottom nav still visible in overlay */}
                    <div className="bg-white border-t">
                        <nav className="flex justify-around items-center h-16">
                            {NAV_ITEMS.map((item) => {
                                let finalItem = item;
                                if (item.label === "Tài khoản") {
                                    if (isAuthenticated && user) {
                                        finalItem = {
                                            ...item,
                                            icon: <div className="w-[22px] h-[22px] flex items-center justify-center bg-primary rounded-full text-[10px] font-bold text-white border border-primary">{getInitials(user.fullName ?? "")}</div>,
                                            href: "/tai-khoan"
                                        };
                                    } else {
                                        finalItem = { ...item, href: "/dang-nhap" };
                                    }
                                }

                                return (
                                    <NavItemButton
                                        key={item.label}
                                        item={finalItem}
                                        isActive={finalItem.href ? location.pathname === finalItem.href : false}
                                        onClick={handleCloseSearch}
                                        variant="overlay"
                                    />
                                );
                            })}
                        </nav>
                    </div>
                </div>
            )}

            {/* Bottom Navigation Bar */}
            <nav className="desktop:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-coffee-200 z-40">
                <div className="flex justify-around items-center h-16">
                    {NAV_ITEMS.map((item) => {
                        // Render UserPopover for "Tài khoản"
                        if (item.label === "Tài khoản") {
                            return (
                                <UserPopover
                                    key={item.label}
                                    user={user}
                                    logout={logout}
                                />
                            );
                        }

                        return (
                            <NavItemButton
                                key={item.label}
                                item={item}
                                isActive={item.href ? location.pathname === item.href : false}
                                onClick={item.isSearch ? handleSearchClick : handleCloseSearch}
                                variant="default"
                            />
                        );
                    })}
                </div>
            </nav>
        </>
    );
}
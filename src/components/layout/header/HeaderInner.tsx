import InputSearch from "@/components/common/InputSearch";
import { RenderCartTooltip } from "@/components/layout/header/CartTooltip";
import UserTooltip from "@/components/layout/header/UserTooltip";
import ProductMegaMenu from "@/components/layout/header/ProductMegaMenu";
import { RenderWishlistTooltip } from "@/components/layout/header/WishlistTooltip";
import { IMenuItem } from "@/interfaces/model/IMenu.interface";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth.store";
import { useCartStore } from "@/stores/useCart.store";
import {
  ChevronDown,
  Globe,
  Menu,
  Search,
  ShieldCheck,
  ShoppingCart,
  X,
  Heart,
} from "lucide-react";
import { memo, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useAuthLogout } from "@/features/auth.feature";
import { useWishlist } from "@/features/wishlist.feature";

interface HeaderInnerProps {
  isTransparent: boolean;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
  menuItems: IMenuItem[] | undefined;
  logoStyle: React.CSSProperties;
}

function normalizeVietnameseText(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function mapBrandSlug(slug: string) {
  if (slug === "aqara") return "aquara";
  return slug;
}

function getChildSlug(child: any) {
  const raw =
    child?.friendly_url ||
    child?.link ||
    child?.slug ||
    child?.url ||
    "";

  return (
    raw
      .toString()
      .trim()
      .replace(/^\/+|\/+$/g, "")
      .split("/")
      .filter(Boolean)
      .pop() || ""
  );
}

function isDistributorMenuItem(item: any) {
  const label = normalizeVietnameseText(String(item?.label || ""));

  return (
    label.includes("hang phan phoi") ||
    label.includes("san pham") ||
    label.includes("product")
  );
}

export const HeaderInner = memo(function HeaderInner({
  isTransparent,
  mobileMenuOpen,
  onToggleMobileMenu,
  onCloseMobileMenu,
  menuItems,
  logoStyle,
}: HeaderInnerProps) {
  const [desktopSearchOpen, setDesktopSearchOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [megaBrand, setMegaBrand] = useState("ecoflow");
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const textColorClass = isTransparent
    ? "text-white hover:text-primary"
    : "text-[#111111] hover:text-primary";

  const iconColor = isTransparent ? "#ffffff" : "#111111";
  const iconClass = isTransparent
    ? "text-white hover:text-primary"
    : "text-[#111111] hover:text-primary";

  const { mutate: logout } = useAuthLogout();
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const cartItems = useCartStore((state) => state.cart);
  const { data: wishlistData } = useWishlist();
  const wishlistItems = isAuthenticated ? (wishlistData?.data?.items ?? []) : [];
  const wishlistCount = wishlistItems.length;

  const desktopMenus = useMemo(() =>
    (menuItems ?? []).filter(
      (item) => item.label !== "Tuyển dụng"
    ),
    [menuItems]);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMegaMenu = (children: any[] = []) => {
    clearCloseTimer();
    setMegaOpen(true);

    if (children.length > 0) {
      const ecoflowItem = children.find(
        (child) => getChildSlug(child) === "ecoflow"
      );

      const firstBrand = getChildSlug(ecoflowItem || children[0]);

      if (firstBrand) {
        setMegaBrand(firstBrand);
      }
    }
  };

  const closeMegaMenuWithDelay = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setMegaOpen(false);
    }, 180);
  };

  useEffect(() => {
    return () => {
      clearCloseTimer();
    };
  }, []);

  return (
    <>
      <div className="relative z-50 mx-auto hidden h-[58px] max-w-[1400px] items-center justify-between bg-white px-6 desktop:flex xl:px-10">
        <div className="flex items-center gap-10">
          <Link
            to="/"
            className="inline-flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <img
              src="/images/logo.png"
              alt="logo"
              width={190}
              height={48}
              className="h-8 w-auto xl:h-9"
              style={logoStyle}
            />
          </Link>

          <nav className="flex items-center gap-7 whitespace-nowrap xl:gap-9">
            {desktopMenus.map((item) => {
              const isDistributorMenu = isDistributorMenuItem(item);

              if (isDistributorMenu) {
                const children = item.children ?? [];

                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => openMegaMenu(children)}
                    onMouseLeave={closeMegaMenuWithDelay}
                  >
                    <button
                      type="button"
                      className={cn(
                        "flex h-[58px] items-center gap-1 text-[15px] font-medium transition-colors duration-200",
                        textColorClass,
                        megaOpen && "text-primary"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown size={15} strokeWidth={2.2} />
                    </button>

                    <div
                      onMouseEnter={clearCloseTimer}
                      onMouseLeave={closeMegaMenuWithDelay}
                    >
                      <ProductMegaMenu
                        open={megaOpen}
                        brand={megaBrand}
                        brands={children}
                        onHoverBrand={(slug) => setMegaBrand(slug)}
                        onClose={() => setMegaOpen(false)}
                      />
                    </div>
                  </div>
                );
              }

              return (
                <div key={item.id} className="relative group">
                  {item.isLink && item.link ? (
                    <Link
                      to={item.link.startsWith("/") ? item.link : `/${item.link}`}
                      className={cn(
                        "flex h-[58px] items-center gap-1 text-[15px] font-medium transition-colors duration-200",
                        textColorClass
                      )}
                    >
                      <span>{item.label}</span>
                      {item.children && item.children.length > 0 && (
                        <ChevronDown size={15} strokeWidth={2.2} />
                      )}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      className={cn(
                        "flex h-[58px] items-center gap-1 text-[15px] font-medium transition-colors duration-200",
                        textColorClass
                      )}
                    >
                      <span>{item.label}</span>
                      {item.children && item.children.length > 0 && (
                        <ChevronDown size={15} strokeWidth={2.2} />
                      )}
                    </button>
                  )}

                  {item.children && item.children.length > 0 && (
                    <div className="invisible absolute left-0 top-full z-50 mt-4 min-w-[230px] rounded-md border border-black/10 bg-white p-3 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:opacity-100">
                      <div className="flex flex-col gap-2">
                        {item.children.map((child) =>
                          child.isLink && child.link ? (
                            <Link
                              key={child.id}
                              to={child.link.startsWith("/") ? child.link : `/${child.link}`}
                              className="rounded px-2 py-1.5 text-[14px] font-medium text-[#333333] transition-all duration-200 hover:bg-gray-50 hover:text-primary"
                            >
                              {child.label}
                            </Link>
                          ) : (
                            <span
                              key={child.id}
                              className="rounded px-2 py-1.5 text-[14px] font-medium text-[#333333]"
                            >
                              {child.label}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-5">
          <div className="relative">
            {desktopSearchOpen ? (
              <div className="w-[240px] xl:w-[280px]">
                <InputSearch isTransparent={false} className="w-full" />
              </div>
            ) : (
              <button
                type="button"
                aria-label="Tìm kiếm"
                className="transition-colors hover:text-primary"
                onClick={() => setDesktopSearchOpen(true)}
              >
                <Search size={22} color="#111111" strokeWidth={2} />
              </button>
            )}
          </div>

          <RenderWishlistTooltip iconColor={iconColor} />
          <UserTooltip user={user} logout={logout} iconColor={iconColor} />
          <RenderCartTooltip data={cartItems} iconColor={iconColor} />
        </div>

      </div>

      <div className="desktop:hidden bg-white">
        <div className="mx-auto flex h-[60px] items-center justify-between px-4">



          <Link to="/" className="inline-flex items-center">
            <img
              src="/images/logo.png"
              alt="logo"
              className="h-7 w-auto object-contain"
              style={logoStyle}
            />
          </Link>


          <div className="flex items-center gap-3">

            <Link
              to={isAuthenticated ? "/tai-khoan/san-pham-yeu-thich" : "/dang-nhap"}
              className={cn(
                "relative flex h-9 w-9 shrink-0 items-center justify-center rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                iconClass
              )}
              aria-label="Sản phẩm yêu thích"
            >
              <Heart size={22} strokeWidth={2} className="block" />

              {wishlistCount > 0 && (
                <span className="absolute -right-1 -top-1 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary px-1 text-[11px] font-semibold leading-none text-white">
                  {wishlistCount > 99 ? "99+" : wishlistCount}
                </span>
              )}
            </Link>

            <Link
              to="/gio-hang"
              className="relative flex h-9 w-9 items-center justify-center"
            >
              <ShoppingCart size={22} />

              {cartItems?.items.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary text-[11px] text-white">
                  {cartItems.items.length}
                </span>
              )}
            </Link>
            <button
              onClick={onToggleMobileMenu}
              className="flex h-9 w-9 items-center justify-center"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

          </div>
        </div>
      </div>
    </>
  );
});
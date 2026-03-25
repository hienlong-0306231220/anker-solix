import InputSearch from "@/components/common/InputSearch";
import { RenderCartTooltip } from "@/components/layout/header/CartTooltip";
import { RenderWishlistTooltip } from "@/components/layout/header/WishlistTooltip";
import UserTooltip from "@/components/layout/header/UserTooltip";

import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";

import { IMenuItem } from "@/interfaces/model/IMenu.interface";

import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth.store";
import { useCartStore } from "@/stores/useCart.store";
import { Heart, Menu, ShieldCheck, ShoppingCart, X } from "lucide-react";
import { memo } from "react";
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

export const HeaderInner = memo(function HeaderInner({
  isTransparent,
  mobileMenuOpen,
  onToggleMobileMenu,
  onCloseMobileMenu,
  menuItems,
  logoStyle,
}: HeaderInnerProps) {
  const textColorClass = isTransparent
    ? "text-gray-200 hover:text-primary"
    : "text-gray-700 hover:text-primary";
  const iconColor = isTransparent ? "#ffffff" : "#333333";
  const iconClass = isTransparent
    ? "text-white hover:text-primary"
    : "text-gray-700 hover:text-primary";


  const { mutate: logout } = useAuthLogout();
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const cartItems = useCartStore((state) => state.cart);

  // Wishlist data for mobile badge
  const { data: wishlistData } = useWishlist();
  const wishlistItems = isAuthenticated ? (wishlistData?.data?.items ?? []) : [];
  const wishlistCount = wishlistItems.length;




  return (
    <>
      {/* desktop */}
      <div className="px-4 mx-auto max-w-7xl desktop:px-6 2xl:px-8">
        <div className="hidden desktop:grid h-[75px] xl:h-[80px] items-center grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          {/* LEFT: menu */}
          <div className="justify-self-start">
            <div className="flex items-center h-full gap-4 xl:gap-6 2xl:gap-8 whitespace-nowrap">
              {menuItems &&
                menuItems.length > 0 &&
                menuItems.map((item) => (
                  <div key={item?.id} className="flex items-center">
                    {item?.children && item?.children?.length > 0 ? (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          {item?.isLink ? (
                            <Link
                              className={cn(
                                "text-[15px] xl:text-[17px] font-medium py-1 inline-block cursor-pointer",
                                "transition-[color,transform] duration-300",
                                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm",
                                textColorClass,
                              )}
                              to={
                                item.link?.startsWith("/")
                                  ? item.link
                                  : `/${item.link}`
                              }
                            >
                              {item.label}
                            </Link>
                          ) : (
                            <span
                              className={cn(
                                "text-[15px] xl:text-[17px] font-medium py-1 inline-block cursor-pointer",
                                "transition-[color,transform] duration-300",
                                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm",
                                textColorClass,
                              )}
                              tabIndex={0}
                            >
                              {item.label}
                            </span>
                          )}
                        </TooltipTrigger>

                        <TooltipContent
                          side="bottom"
                          align="start"
                          className="bg-white rounded-sm border border-black/10 shadow-lg min-w-[220px] xl:min-w-[260px] p-3"
                        >
                          <div className="flex flex-col gap-2">
                            {item.children.map((child) => (
                              child.isLink ? (
                                <Link
                                  to={
                                    child.link?.startsWith("/")
                                      ? child.link
                                      : `/${child.link}`
                                  }
                                  className="inline-block py-1 text-[15px] font-medium text-[#333]
                                     transition-[color,transform] duration-300
                                     hover:text-primary hover:translate-x-1
                                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                                  key={child.id}
                                >
                                  {child.label}
                                </Link>
                              ) : (
                                <span
                                  className="inline-block py-1 text-[15px] font-medium text-[#333]
                                     transition-[color,transform] duration-300
                                     hover:text-primary hover:translate-x-1
                                     cursor-default
                                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                                  key={child.id}
                                >
                                  {child.label}
                                </span>
                              )
                            ))}
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    ) : item?.isLink ? (
                      <Link
                        className={cn(
                          "text-[15px] xl:text-[17px] font-medium py-1 inline-block",
                          "transition-[color,transform] duration-300",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm",
                          textColorClass,
                        )}
                        to={
                          item.link?.startsWith("/")
                            ? item.link
                            : `/${item.link}`
                        }
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <span
                        className={cn(
                          "inline-block py-1 text-[15px] xl:text-[17px] font-medium",
                          textColorClass,
                        )}
                      >
                        {item.label}
                      </span>
                    )}
                  </div>
                ))}
            </div>
          </div>

          {/* CENTER: logo */}
          <div className="justify-self-center">
            <Link
              to="/"
              className="inline-flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <img
                src="/images/logo.png"
                alt="logo"
                width={150}
                height={64}
                className="w-auto h-12 xl:h-16 filter-none"
                style={logoStyle}
              />
            </Link>
          </div>

          {/* RIGHT: actions */}
          <div className="justify-self-end">
            <div className="flex items-center h-full gap-3 xl:gap-5">
              <div className="w-[220px] xl:w-[260px] 2xl:w-[320px]">
                <InputSearch isTransparent={isTransparent} />
              </div>

              <div className="flex items-center gap-3 xl:gap-4">
                <RenderWishlistTooltip iconColor={iconColor} />

                <RenderCartTooltip data={cartItems} iconColor={iconColor} />

                <UserTooltip user={user} logout={logout} iconColor={iconColor} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* mobile layout  */}
      <div className="px-2 mx-auto z-10">
        <div className="flex items-center justify-between h-16 desktop:hidden">
          <button
            type="button"
            onClick={onToggleMobileMenu}
            className={cn("p-2 transition-colors", iconClass)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}
          </button>

          <Link
            to="/"
            className="inline-flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <img
              src="/images/logo.png"
              alt="SMC Logo"
              width={112}
              height={48}
              className="w-auto h-12 filter-none"
              style={logoStyle}
            />
          </Link>

          <div className="flex items-center gap-3">
            <Link to="/kiem-tra-bao-hanh"
              className={cn(
                "relative transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm p-1",
                iconClass,
              )}
              aria-label="Kiểm tra bảo hành">
              <ShieldCheck size={22} />
            </Link>
            <Link
              to={isAuthenticated ? "/tai-khoan/san-pham-yeu-thich" : "/dang-nhap"}
              className={cn(
                "relative transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm p-1",
                iconClass,
              )}
              aria-label="Sản phẩm yêu thích"
            >
              <Heart size={22} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 inline-flex items-center justify-center rounded-full bg-primary text-white text-[11px] font-semibold px-1.5 min-w-[18px] h-[18px] leading-none">
                  {wishlistCount > 99 ? "99+" : wishlistCount}
                </span>
              )}
            </Link>

            <Link
              to="/gio-hang"
              className={cn(
                "relative transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm p-1",
                iconClass,
              )}
              aria-label="Giỏ hàng"
            >
              <ShoppingCart size={24} />
              {cartItems?.items.length > 0 && (
                <span className="absolute -top-1 -right-1 inline-flex items-center justify-center rounded-full bg-primary text-white text-[11px] font-semibold px-1.5 min-w-[18px] h-[18px] leading-none">
                  {cartItems.items.length > 99 ? "99+" : cartItems.items.length}
                </span>
              )}
            </Link>

            {/* {isAuthenticated ? (
              <Button
                type="button"
                onClick={logout}
                className={cn(
                  "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm p-1",
                  iconClass,
                )}
                aria-label="Đăng xuất"
              >
                <User size={22} />
              </Button>
            ) : (
              <Link
                to="/dang-nhap"
                className={cn(
                  "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm p-1",
                  iconClass,
                )}
                aria-label="Đăng nhập"
              >
                <User size={22} />
              </Link>
            )} */}
          </div>
        </div>
      </div>
    </>
  );
});
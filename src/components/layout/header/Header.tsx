import { useMemo, useState, useCallback, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useHeaderScrollMotion } from "@/hooks/useHeaderScrollMotion";

import { useGetMenu } from "@/features/menu.feature";
import { HeaderInner } from "@/components/layout/header/HeaderInner";
import { TopBar } from "@/components/layout/header/TopBar";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";
  const { headerStyles, isScrolled } = useHeaderScrollMotion(isHome);
  const { data: menuData } = useGetMenu();

  const isTransparent = isHome && !isScrolled;

  const handleCloseMobileMenu = useCallback(() => setMobileMenuOpen(false), []);
  const handleToggleMobileMenu = useCallback(
    () => setMobileMenuOpen((prev) => !prev),
    [],
  );

  // ✅ đóng menu mỗi lần điều hướng (kể cả query/hash)
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.key]);

  const logoStyle = useMemo(() => ({ filter: "none" }), []);

  // ✅ click bất kỳ <a> nào trong menu => đóng menu
  const handleNavClickCapture = useCallback(
    (e: React.MouseEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("a")) {
        handleCloseMobileMenu();
      }
    },
    [handleCloseMobileMenu],
  );

  return (
    <>
      <motion.header className="fixed top-0 left-0 w-full z-30" style={headerStyles}>
        <TopBar />
        <HeaderInner
          isTransparent={isTransparent}
          mobileMenuOpen={mobileMenuOpen}
          onToggleMobileMenu={handleToggleMobileMenu}
          onCloseMobileMenu={handleCloseMobileMenu}
          menuItems={menuData?.data}
          logoStyle={logoStyle}
        />
      </motion.header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-menu-wrapper"
            className="fixed inset-0 z-[110] desktop:hidden"
            initial={{ opacity: 0, pointerEvents: "none" }}
            animate={{ opacity: 1, pointerEvents: "auto" }}
            exit={{ opacity: 0, pointerEvents: "none" }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            {/* Overlay */}
            <motion.div
              className="absolute inset-0 bg-black/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={handleCloseMobileMenu}
            />

            {/* Sidebar */}
            <motion.aside
              className="absolute top-0 left-0 h-full w-[350px] bg-white z-[120] shadow-2xl overflow-y-auto overscroll-contain"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-4 border-b border-gray-100">
                  <img
                    src="/images/logo.png"
                    alt="SMC Logo"
                    className="w-auto h-10 filter-none"
                  />
                  <button
                    type="button"
                    onClick={handleCloseMobileMenu}
                    className="p-2 text-gray-500 transition-colors hover:text-red-500"
                  >
                    <X size={24} />
                  </button>
                </div>

                {/* ✅ đóng menu bằng capture (khỏi cần onClick từng Link) */}
                <nav className="flex flex-col gap-2 p-4" onClickCapture={handleNavClickCapture}>
                  {menuData?.data?.map((item) => (
                    <div key={item.id} className="border-b border-gray-50 last:border-0">
                      {/* Parent item */}
                      {item.isLink && item.link ? (
                        <Link
                          to={item.link.startsWith("/") ? item.link : `/${item.link}`}
                          className="flex items-center justify-between py-3 text-base font-semibold text-gray-800 transition-colors hover:text-primary"
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <div className="flex items-center justify-between py-3 text-base font-semibold text-gray-800">
                          {item.label}
                        </div>
                      )}

                      {/* Children */}
                      {item.children && item.children.length > 0 && (
                        <div className="flex flex-col gap-2 pb-2 pl-4">
                          {item.children.map((child) =>
                            child.isLink && child.link ? (
                              <Link
                                key={child.id}
                                to={child.link.startsWith("/") ? child.link : `/${child.link}`}
                                className="py-2 text-sm font-medium text-gray-600 transition-colors hover:text-primary"
                              >
                                {child.label}
                              </Link>
                            ) : (
                              <span
                                key={child.id}
                                className="py-2 text-sm font-medium text-gray-600 cursor-default"
                              >
                                {child.label}
                              </span>
                            ),
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </nav>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {!isHome && <div className="h-[70px] xl:h-[75px] desktop:h-[111px]" />}
    </>
  );
}

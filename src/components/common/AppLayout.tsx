import { Outlet, useLocation } from "react-router-dom";
import Header from "@/components/layout/header/Header";
import BottomNav from "@/components/layout/header/BottomNav";
import { useEffect } from "react";


import Footer from "@/components/layout/footer/Footer";
import HotlinePill from "@/components/common/HotlinePill";

export default function AppLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);



  return (
    <div className="min-h-screen overflow-y-hidden">
      <Header />

      <main className="w-full">
        <Outlet />
      </main>

      <Footer />

      <BottomNav />
      <HotlinePill />
    </div>
  );
}

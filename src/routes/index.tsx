import React, { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { useGetAllCart } from "@/features/cart.feature";
import PageLoader from "@/components/common/PageLoader";


const ProtectedRoute = React.lazy(() => import("@/routes/ProtectedRoute"));
const GuestRoute = React.lazy(() => import("@/routes/GuestRoute"));
const NotFound = React.lazy(() => import("@/components/common/NotFound"));

const AuthSessionWatcher = React.lazy(() => import("@/routes/AuthSessionWatcher"));
const CartPage = React.lazy(() => import("@/pages/cart/Page"));


const LoginPage = React.lazy(() => import("@/pages/login/page"));
const AppLayout = React.lazy(() => import("@/components/common/AppLayout"));
const ProductPage = React.lazy(() => import("@/pages/product/page"));
const AccountPage = React.lazy(() => import("@/pages/account/page"));
const HomePage = React.lazy(() => import("@/pages/home/page"));
const NewsPage = React.lazy(() => import("@/pages/news/page"));
const NewsDetailPage = React.lazy(() => import("@/pages/news-detail/page"));
const ContactPage = React.lazy(() => import("@/pages/contact/page"));
const ShopPage = React.lazy(() => import("@/pages/shop/page"));
const CheckWarrantyPage = React.lazy(() => import("@/pages/check-waranty/page"));
const RecruitDetailPage = React.lazy(() => import("@/pages/recruit-detail/page"));
const RegisterPage = React.lazy(() => import("@/pages/register/page"));
const PayPage = React.lazy(() => import("@/pages/pay/page"));
const RecruitPage = React.lazy(() => import("@/pages/recruit/page"));
const PromotionPage = React.lazy(() => import("@/pages/promotion/page"));
const PromotionDetailPage = React.lazy(() => import("@/pages/promotion-detail/page"));
const WishlistPage = React.lazy(() => import("@/pages/wishlist/page"));
const PolicyPage = React.lazy(() => import("@/pages/policy/page"));
const ChangePasswordPage = React.lazy(() => import("@/pages/change-password/page"));




export function AppRoutes() {
  useGetAllCart();

  return (
    <>
      <AuthSessionWatcher />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<HomePage />} />
            {/* <Route path="/san-pham" element={<ShopPage />} /> */}
            <Route path="/hang-phan-phoi/:brand" element={<ShopPage />} />
            <Route path="/kiem-tra-bao-hanh" element={<CheckWarrantyPage />} />
            <Route path="/tin-tuc" element={<NewsPage />} />
            <Route path="/khuyen-mai" element={<PromotionPage />} />
            <Route path="/khuyen-mai/:slug" element={<PromotionDetailPage />} />
            <Route path="/tuyen-dung" element={<RecruitPage />} />
            <Route path="/tuyen-dung/:slug" element={<RecruitDetailPage />} />
            <Route path="/lien-he" element={<ContactPage />} />
            <Route path="/tin-tuc/:slug" element={<NewsDetailPage />} />
            <Route path="/san-pham/:slug" element={<ProductPage />} />
            <Route path="/chinh-sach/:slug" element={<PolicyPage />} />

            <Route element={<GuestRoute />}>
              <Route path="/dang-nhap" element={<LoginPage />} />
              <Route path="/dang-ky" element={<RegisterPage />} />
            </Route>
            <Route element={<ProtectedRoute />}>
              <Route path="/doi-mat-khau" element={<ChangePasswordPage />} />
              <Route path="/tai-khoan" element={<AccountPage />} />
              <Route path="/tai-khoan/san-pham-yeu-thich" element={<WishlistPage />} />
              <Route path="/gio-hang" element={<CartPage />} />
              <Route path="/thanh-toan/:id" element={<PayPage />} />

            </Route>

            {/* Catch-all cho route không tồn tại */}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}

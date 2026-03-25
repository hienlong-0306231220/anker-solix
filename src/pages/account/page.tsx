/**
 * Account Page
 * - Displays user profile information with edit functionality
 * - Uses ProfileForm component for profile management
 */
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/stores/auth.store";
import ProfileForm from "@/components/pages/profile/ProfileForm";
import { useShallow } from "zustand/react/shallow";
import { buildSeo } from "@/lib/seo";
import SeoMeta from "@/components/common/SeoMeta";

function AccountPage() {
  const title =
    "Smart Connection - Tài khoản";
  const description =
    "SMC (Smart Connection) cung cấp giải pháp Smart Home & IoT chính hãng, tư vấn triển khai trọn gói, bảo hành rõ ràng và giá trị bền vững cho gia đình, doanh nghiệp.";
  const siteUrl = "https://smartconnection.com.vn";
  const canonical = `${siteUrl}/`;
  const ogImage = `${siteUrl}/images/logo.png`;
  const geoPosition = "10.7746;106.7030";
  const seo = buildSeo({
    defaults: {
      title,
      description,
      canonical,
      keywords:
        "Smart Connection, SMC, Smart Home, IoT, nhà thông minh, thiết bị thông minh, giải pháp nhà thông minh",
      image: ogImage,
    },
    siteName: "Smart Connection",
    extraMeta: [
      { name: "geo.region", content: "VN-SG" },
      { name: "geo.placename", content: "Quận 1, TP. Hồ Chí Minh" },
      { name: "geo.position", content: geoPosition },
      { name: "ICBM", content: geoPosition },
    ],
  });

  // Use useShallow to prevent infinite re-renders when selecting multiple values
  const { user, logout } = useAuthStore(
    useShallow((state) => ({
      user: state.user,
      logout: state.logout,
    }))
  );

  return (
    <div>
      <SeoMeta {...seo} />
      <div className="max-w-6xl mx-auto px-4 py-12 space-y-6 md:my-5">
        {/* Welcome Section */}
        <div className="rounded-lg border bg-white p-6 shadow-sm space-y-3">
          <p className="text-sm font-medium text-primary uppercase tracking-wide">
            Tài khoản
          </p>
          <h1 className="text-2xl font-semibold text-gray-900">
            Xin chào, {user?.fullName || user?.username || "khách"}!
          </h1>

          <div className="pt-2">
            <Button variant="outline" onClick={() => logout()} className="text-white bg-primary border-primary hover:bg-transparent hover:text-primary/80">
              Đăng xuất
            </Button>
          </div>
        </div>

        {/* Profile Form Section */}
        <ProfileForm />
      </div>
    </div>
  );

}

export default AccountPage;

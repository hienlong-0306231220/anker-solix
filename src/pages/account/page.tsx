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
    <div className="bg-slate-50/60">
      <SeoMeta {...seo} />
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 lg:py-12 md:my-5">
        <main className="space-y-6">
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                    Tài khoản
                  </p>
                  <h1 className="mt-1 text-2xl font-semibold text-slate-900">
                    Xin chào, {user?.fullName || user?.username || "khách"}!
                  </h1>
                </div>
              </div>

              <Button
                variant="outline"
                onClick={() => logout()}
                className="w-full border-primary bg-primary text-white hover:bg-white hover:text-primary sm:w-auto"
              >
                Đăng xuất
              </Button>
            </div>
          </section>

          <section>
            <div className="mb-5 px-1">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                Thông tin cá nhân
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Cập nhật thông tin cá nhân.
              </p>
            </div>

            <ProfileForm />
          </section>
        </main>
      </div>
    </div>
  );

}

export default AccountPage;

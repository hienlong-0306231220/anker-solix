// import Banner from "@/components/pages/login/banner";
import SeoMeta from "@/components/common/SeoMeta";
import FormLogin from "@/components/pages/login/FormLogin";
import { buildSeo } from "@/lib/seo";

function LoginPage() {
  const title =
    "Smart Connection - Đăng nhập";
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
  return (
    <div className="">
      <SeoMeta {...seo} />
      <div className="mx-auto max-w-xl items-start py-10 md:py-16 px-4">
        <div className="space-y-6">
          <div className="space-y-3">
            <p className="text-sm sm:text-md uppercase font-semibold tracking-wide text-primary">
              Chào mừng trở lại
            </p>
            <h1 className="text-3xl font-bold text-text_primary">Đăng nhập</h1>
          </div>
        </div>

        <div className="w-full mt-3 flex justify-center">
          <FormLogin />
        </div>
      </div>
    </div>
  );
}

export default LoginPage;

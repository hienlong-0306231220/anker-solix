import ChangePasswordForm from "@/components/pages/changePassword/ChangePasswordForm";
import SeoMeta from "@/components/common/SeoMeta";
import { buildSeo } from "@/lib/seo";

export default function ChangePasswordPage() {
    const title =
        "Smart Connection - Đổi mật khẩu";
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
            {/* <Banner /> */}

            <div className="mx-auto max-w-xl items-start py-10 md:py-16 px-4">
                <div className="space-y-6">
                    <div className="space-y-3">
                        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                            Bạn quên mật khẩu ?
                        </p>
                        <h1 className="text-3xl font-bold text-gray-900">Đổi mật khẩu</h1>
                    </div>
                </div>

                <div className="w-full mt-3 flex justify-center">
                    <ChangePasswordForm />
                </div>
            </div>
        </div>
    );
}

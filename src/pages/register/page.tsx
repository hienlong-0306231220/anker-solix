import SeoMeta from "@/components/common/SeoMeta";
import RegisterForm from "@/components/pages/register/RegisterForm";
import { buildSeo } from "@/lib/seo";

function RegisterPage() {
    const title =
        "Smart Connection - Đăng ký";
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
        <div className="space-y-10 pb-16 md:my-5">
            <SeoMeta {...seo} />
            {/* Optional: Add a Banner here if decided later, similar to LoginPage */}
            {/* For now just a simple header or spacing as user requested no banner */}

            <div className="mx-auto max-w-5xl items-start gap-10 px-4 pt-10">
                <div className="space-y-6">
                    <div className="space-y-3">
                        <p className="text-sm sm:text-md uppercase font-semibold tracking-wide text-primary">
                            Điền thông tin để trở thành thành viên của chúng tôi
                        </p>
                        <h1 className="text-3xl font-bold text-text_primary">Đăng ký tài khoản</h1>
                    </div>
                </div>

                <div className="w-full mt-8 flex justify-center">
                    <div className="w-full max-w-5xl bg-white p-6 rounded-lg shadow-sm border">
                        <RegisterForm />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default RegisterPage;

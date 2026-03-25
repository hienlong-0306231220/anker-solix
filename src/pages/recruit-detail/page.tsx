import SeoMeta from "@/components/common/SeoMeta";
import RecruitDetailPage from "@/components/pages/recruitDetail/RecruitDetailPage";
import { buildSeo } from "@/lib/seo";

export default function Page() {
    const title =
        "Smart Connection - Tuyển dụng";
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
        <div className="md:my-5">
            <SeoMeta {...seo} />
            <RecruitDetailPage />
        </div>
    );
}

import ChangePasswordForm from "@/components/pages/changePassword/ChangePasswordForm";
import SeoMeta from "@/components/common/SeoMeta";
import { buildSeo } from "@/lib/seo";
import { LockKeyhole, ShieldCheck, ShieldEllipsis } from "lucide-react";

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
        <div className="bg-slate-50/70">
            <SeoMeta {...seo} />

            <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:py-14 lg:grid-cols-[360px_minmax(0,1fr)] md:my-5">
                <aside className="space-y-4">
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-7">
                        <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <LockKeyhole className="h-5 w-5" />
                        </div>

                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                            Bảo mật tài khoản
                        </p>
                        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                            Đổi mật khẩu
                        </h1>
                        <p className="mt-3 text-sm leading-6 text-slate-600">
                            Mật khẩu mới nên đủ mạnh để bảo vệ tài khoản và dữ liệu cá nhân của bạn.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-7">
                        <p className="text-sm font-semibold text-slate-900">Khuyến nghị</p>

                        <ul className="mt-4 space-y-3 text-sm text-slate-600">
                            <li className="flex items-start gap-2.5">
                                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                                Dùng tối thiểu 8 ký tự, kết hợp chữ hoa, chữ thường và số.
                            </li>
                            <li className="flex items-start gap-2.5">
                                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                                Không dùng lại mật khẩu cũ hoặc mật khẩu đã dùng ở dịch vụ khác.
                            </li>
                            <li className="flex items-start gap-2.5">
                                <ShieldEllipsis className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                                Không dùng mật khẩu quá phức tạp, khó nhớ.
                            </li>
                        </ul>
                    </div>
                </aside>

                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                    <ChangePasswordForm />
                </section>
            </div>
        </div>
    );
}

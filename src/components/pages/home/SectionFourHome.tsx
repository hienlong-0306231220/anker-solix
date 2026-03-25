import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { bannerKeys } from "@/constants/values.constant";
import { useBanner } from "@/hooks/useBanner";

export default function SectionFourHome() {
    const banner = useBanner(bannerKeys.bannerSectionFourHome, 0);
    const isMobile = useMediaQuery("(max-width: 768px)");
    // const marqueeItems = [
    //     { icon: <Truck size={20} />, text: "Giao hàng toàn quốc" },
    //     { icon: <ShieldCheck size={20} />, text: "Đảm bảo chất lượng" },
    //     { icon: <RefreshCw size={20} />, text: "Đổi trả dễ dàng" },
    //     { icon: <Truck size={20} />, text: "Giao hàng nhanh chóng" },
    // ];

    if (!banner || Array.isArray(banner)) {
        return null;
    }

    return (
        <section className="w-full pb-8 bg-[#FAFAFA] overflow-hidden">
            <div className="max-w-7xl mx-auto px-4"> {/* Reduced max-width for compact look like design */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: isMobile ? 0.2 : 0.4 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="bg-white rounded-lg shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
                >
                    {/* Left Column: Content */}
                    <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-between h-full relative">
                        <div>
                            <h2 className="text-[22px] md:text-3xl font-bold uppercase text-text_primary text-start mb-6 tracking-wide">
                                Tại sao bạn nên chọn sản phẩm do Kết Nối Thông Minh phân phối?
                            </h2>
                            {/* <p className="text-text_primary text-sm md:text-[15px] text-start leading-relaxed mb-8">
                                Khám phá yếu tố chất lượng hàng đầu của sản phẩm cà phê tại cửa hàng của chúng tôi,
                                nơi mang đến cho bạn trải nghiệm thưởng thức cà phê nguyên chất tuyệt vời nhất.
                            </p> */}

                            {/* List Items */}
                            <div className="space-y-6 mb-8 text-text_primary">
                                {[
                                    { num: "01", text: "Địa điểm mua hàng tiện lợi cho quý đại lý ngay tại trung tâm thành phố." },
                                    { num: "02", text: "Nhân viên tại Smart Connection trung bình có ít nhất 05 năm kinh nghiệm làm việc cho chúng tôi và có trình độ chuyên môn cao. " },
                                    { num: "03", text: "Sản phẩm mới liên tục được nhập về, đáp ứng kịp thời thị hiếu của thị trường." },
                                    { num: "04", text: "Giá cả sản phẩm hợp lý với hàng chất lượng đúng như cam kết." },
                                    { num: "05", text: "SMC đảm bảo 100% sự hài lòng của quý đối tác, quý đại lý." },
                                    { num: "06", text: "Ưu đãi đặc biệt cho Quý đại lý thường xuyên mua số lượng lớn." },
                                ].map((item, index) => (
                                    <motion.div
                                        key={index}
                                        whileHover={{ x: 10 }}
                                        className="flex items-center gap-6 border-b border-gray-200 pb-2 group cursor-pointer transition-colors"
                                    >
                                        <span className="text-[24px] md:text-xl font-medium transition-colors">{item.num}</span>
                                        <span className="text-[16px] md:text-lg font-medium transition-colors">{item.text}</span>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Button */}
                            <div className="flex justify-center items-center mb-4">
                                <Link
                                    to="/hang-phan-phoi/aqara"
                                    className="bg-primary border-primary border text-white px-8 py-3 font-semibold rounded hover:bg-white hover:text-primary transition-colors duration-300 shadow-md uppercase text-sm tracking-widest">
                                    Khám Phá Ngay
                                </Link>
                            </div>
                        </div>

                        {/* Footer Marquee */}
                        {/* <div className="w-full border-t border-gray-100 pt-6 overflow-hidden">
                            <div className="flex w-fit">
                                {[0, 1].map((i) => (
                                    <motion.div
                                        key={i}
                                        className="flex gap-8 whitespace-nowrap pr-12"
                                        animate={{ x: "-100%" }}
                                        transition={{
                                            repeat: Infinity,
                                            ease: "linear",
                                            duration: 50,
                                        }}
                                    >
                                        {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, idx) => (
                                            <div key={idx} className="flex items-center gap-3 text-xs md:text-sm font-medium text-[#444]">
                                                <span className="text-[#888]">{item.icon}</span>
                                                <span>{item.text}</span>
                                            </div>
                                        ))}
                                    </motion.div>
                                ))}
                            </div>
                        </div> */}
                    </div>

                    {/* Right Column: Image */}
                    <div className="lg:col-span-5 min-h-[400px] md:h-[650px] h-[350px] lg:min-h-full">
                        <img
                            src={banner.picture}
                            alt="SMC"
                            loading="lazy"
                            className="w-full object-cover h-full"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

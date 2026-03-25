import { bannerKeys } from "@/constants/values.constant";
import { useBanner } from "@/hooks/useBanner";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import "swiper/css";
import "swiper/css/pagination";

export default function SectionFiveHome() {
    const banner = useBanner(bannerKeys.bannerAdvertisingHome);

    if (!banner || !Array.isArray(banner)) {
        return null;
    }



    return (
        <section className="w-full md:py-16 py-8 bg-[#FAFAFA] overflow-hidden">
            <div className="max-w-7xl mx-auto px-4">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="text-center mb-5"
                >
                    <h2 className="text-[22px] md:text-4xl font-bold uppercase text-text_primary mb-4 tracking-wide">
                        HÀNH TRÌNH CỦA CHÚNG TÔI
                    </h2>
                    <p className="text-text_primary text-sm md:text-base font-light max-w-2xl mx-auto">
                        Smart Connection không ngừng đổi mới để kết nối công nghệ với giá trị thực tiễn, mang đến giải pháp hiệu quả và bền vững cho doanh nghiệp trong kỷ nguyên số.
                    </p>
                </motion.div>

                {/* Swiper */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <Swiper
                        modules={[Navigation, Pagination, Autoplay]}
                        spaceBetween={30}
                        slidesPerView={1}
                        loop={true}
                        breakpoints={{
                            640: { slidesPerView: 1 },
                            768: { slidesPerView: 2 },
                            1024: { slidesPerView: 2 },
                        }}
                        autoplay={{ delay: 3500, disableOnInteraction: false }}
                        // pagination={{ clickable: true }}
                        className="!pb-12"
                    >
                        {banner.map((items) => (
                            <SwiperSlide key={items.id} className="h-full">
                                <div className="flex flex-col lg:flex-row items-center gap-6 h-full p-4 cursor-pointer">
                                    {/* Image Container with Hover Scale */}
                                    <div className="w-full lg:w-1/2 overflow-hidden rounded-sm aspect-square max-w-[350px] shadow-sm">
                                        <img
                                            src={items.picture}
                                            alt={items.title}
                                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110 cursor-pointer"
                                        />
                                    </div>

                                    {/* Content */}
                                    <div className="w-full lg:w-1/2 text-center lg:text-left">
                                        <h3 className="text-xl font-bold text-text_primary mb-3">
                                            {items.title}
                                        </h3>
                                        <p className="text-text_primary text-sm leading-relaxed mb-6 line-clamp-3">
                                            {items.description}
                                        </p>
                                        <Link
                                            to={items.link}
                                            className="inline-block px-6 py-2 bg-primary border border-primary text-white text-sm font-semibold rounded hover:bg-white hover:text-primary transition-colors uppercase tracking-wider"
                                        >
                                            Khám phá
                                        </Link>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </motion.div>
            </div>
        </section>
    );
}
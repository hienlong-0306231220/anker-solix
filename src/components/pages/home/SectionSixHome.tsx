import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import "swiper/css";
import "swiper/css/pagination";
import { useBrand } from "@/features/brand.feature";

export default function SectionSixHome() {
    const { data: brands } = useBrand();

    if (!brands?.data || brands.data.length === 0) {
        return null;
    }

    return (
        <section className="w-full md:py-16 py-8 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="text-center mb-12"
                >
                    <h2 className="text-[24px] md:text-4xl font-bold uppercase text-text_primary mb-4 tracking-wide">
                        HÃNG PHÂN PHỐI
                    </h2>
                    <p className="text-text_primary text-sm md:text-base font-light max-w-2xl mx-auto">
                        Chúng tôi tự hào là đối tác phân phối chính hãng của các thương hiệu hàng đầu thế giới.
                    </p>
                </motion.div>

                {/* Content */}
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
                        centerInsufficientSlides={true}
                        centeredSlides={false}
                        loop={brands.data.length > 3}
                        autoplay={{ delay: 3000, disableOnInteraction: false }}
                        pagination={{ clickable: true }}
                        breakpoints={{
                            640: { slidesPerView: 2, spaceBetween: 20 },
                            768: { slidesPerView: 3, spaceBetween: 30 },
                            1024: { slidesPerView: 3, spaceBetween: 40 }, // Show all 3 exactly
                        }}
                        className="!pb-14"
                    >
                        {brands.data.map((item) => (
                            <SwiperSlide key={item.id} className="h-full cursor-pointer">
                                <Link to={`/hang-phan-phoi/${item.url}`} className="block group h-full">
                                    <div className="flex flex-col items-center h-full p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300">
                                        {/* Circular Image Container */}
                                        <div className="w-28 h-28 md:w-40 md:h-40 rounded-full bg-gray-50 border border-gray-200 p-6 mb-5 flex-shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                                            <img
                                                src={item.picture}
                                                alt={item.title}
                                                className="w-full h-full object-contain mix-blend-multiply"
                                            />
                                        </div>

                                        {/* Content */}
                                        <div className="text-center flex-1 flex flex-col items-center">
                                            <h3 className="text-lg font-bold text-text_primary mb-2 group-hover:text-primary transition-colors uppercase tracking-wide">
                                                {item.title}
                                            </h3>
                                            <p className="text-text_primary text-sm leading-relaxed line-clamp-3">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </motion.div>
            </div>
        </section>
    );
}

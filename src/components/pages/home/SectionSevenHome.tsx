import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { motion } from "motion/react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import CardReview from "@/components/common/CardReview";
import { useGetListReview } from "@/features/review.feature";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function SectionSevenHome() {
    const { data: reviews } = useGetListReview();
    const total = reviews?.data?.length || 0;


    if (!reviews?.data || reviews.data.length === 0) {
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
                    className="text-center mb-10"
                >
                    <h2 className="text-[24px] md:text-4xl font-bold uppercase text-text_primary mb-4 tracking-wide">
                        KHÁCH HÀNG ĐÁNH GIÁ
                    </h2>
                    <p className="text-text_primary text-sm md:text-base font-light max-w-2xl mx-auto">
                        Những khoảnh khắc tuyệt vời của khách hàng cùng sản phẩm của chúng tôi.
                    </p>
                </motion.div>

                {/* Swiper */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative group/swiper"
                >
                    <Swiper
                        modules={[Navigation, Pagination, Autoplay]}
                        spaceBetween={24}
                        slidesPerView={1}
                        loop={reviews.data.length > 3}
                        autoplay={{ delay: 4000, disableOnInteraction: false }}
                        pagination={{ clickable: true }}
                        navigation={{
                            nextEl: ".swiper-button-next-custom-review",
                            prevEl: ".swiper-button-prev-custom-review",
                        }}
                        breakpoints={{
                            640: { slidesPerView: 2 },
                            768: { slidesPerView: 3 },
                            1024: { slidesPerView: 3 },
                        }}
                        className="!pb-14"
                    >
                        {reviews.data.map((review) => (
                            <SwiperSlide key={review.id} className="h-full cursor-pointer">
                                <CardReview review={review} />
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* Custom Navigation Buttons - inside relative container */}
                    {total > 2 && (
                        <>
                            <button
                                className="swiper-button-prev-custom-review absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 
                                  flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md border border-gray-100
                                  text-gray-600 transition-all duration-300
                                  hover:bg-primary hover:text-white hover:scale-110 hover:border-primary
                                  disabled:!opacity-0 disabled:!invisible"
                                aria-label="Previous"
                                type="button"
                            >
                                <ChevronLeft size={20} />
                            </button>
                            <button
                                className="swiper-button-next-custom-review absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 z-10 
                                  flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md border border-gray-100
                                  text-gray-600 transition-all duration-300
                                  hover:bg-primary hover:text-white hover:scale-110 hover:border-primary
                                  disabled:!opacity-0 disabled:!invisible"
                                aria-label="Next"
                                type="button"
                            >
                                <ChevronRight size={20} />
                            </button>
                        </>
                    )}
                </motion.div>
            </div>
        </section>
    );
}

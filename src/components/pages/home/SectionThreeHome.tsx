import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { motion } from "motion/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { useBanner } from "@/hooks/useBanner";
import { bannerKeys } from "@/constants/values.constant";
import { useGetTopProduct } from "@/features/product.feature";
import CardProduct from "@/components/common/CardProduct";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function SectionThreeHome() {

  const banner = useBanner(bannerKeys.bannerSectionTwoHome, 0);
  const { data: topProducts } = useGetTopProduct();
  const total = topProducts?.data?.length || 0;

  if (!banner || Array.isArray(banner)) {
    return null;
  }

  if (!topProducts?.data || topProducts.data.length === 0) {
    return null;
  }

  return (
    <section className="w-full md:py-16 py-8  bg-[#FAFAFA] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-5"
        >
          <h2 className="text-[24px] md:text-4xl font-bold uppercase text-text_primary mb-3 tracking-wide">
            SẢN PHẨM NỔI BẬT
          </h2>
          <p className="text-text_primary text-sm md:text-base max-w-3xl mx-auto font-light">
            Khám phá những sản phẩm được yêu thích nhất.
          </p>
        </motion.div>

        {/* Slider Code */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="relative group/swiper"
        >
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            navigation={{
              nextEl: ".swiper-button-next-custom",
              prevEl: ".swiper-button-prev-custom",
            }}
            spaceBetween={16}
            slidesPerView={2}
            slidesPerGroup={2}
            loop={topProducts?.data.length > 3}
            breakpoints={{
              640: { slidesPerView: 3, spaceBetween: 24 },
              768: { slidesPerView: 3, spaceBetween: 24 },
              1024: { slidesPerView: 4, spaceBetween: 24 },
            }}
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            // pagination={{ clickable: true }}
            className="!pb-10 !pt-4"
          >
            {topProducts?.data.map((item) => (
              <SwiperSlide key={item.id} className="h-full cursor-pointer">
                <CardProduct product={item} />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          {total > 2 && (
            <>
              <button
                className="swiper-button-prev-custom absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 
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
                className="swiper-button-next-custom absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 z-10 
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

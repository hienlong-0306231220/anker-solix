import { bannerKeys } from "@/constants/values.constant";
import { useBanner } from "@/hooks/useBanner";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import CardFeaturedProduct from "@/components/common/CardFeaturedProduct";
import { useGetFeaturedProduct } from "@/features/product.feature";

export default function SectionTwoHome() {
  const banner = useBanner(bannerKeys.bannerSectionTwoHome, 0);
  const { data: featuredProducts } = useGetFeaturedProduct();
  const total = featuredProducts?.data?.length || 0;

  if (!banner || Array.isArray(banner)) {
    return null;
  }

  if (!featuredProducts?.data || featuredProducts.data.length === 0) {
    return null;
  }

  return (
    <section className="w-full md:py-16 py-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Banner Data */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="mb-8">
              <h2 className="text-[24px] md:text-4xl font-bold uppercase text-[#333] mb-4 tracking-wide">
                {banner.title}
              </h2>
              <p className="text-[#333] text-base font-light mb-6 leading-relaxed text-justify">
                {banner.description}
              </p>

              <div className="flex justify-end">
                <Link
                  className="flex items-center gap-2 font-bold text-[#333] hover:text-primary transition-colors w-fit group"
                  to={banner.link}
                >
                  Khám phá{" "}
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>

            <div className="relative mt-4">
              <img
                src={banner.picture}
                alt={banner.title}
                className="w-full h-auto object-contain max-w-[300px] mx-auto lg:mx-0"
              />
            </div>
          </motion.div>

          {/* Right Column: Products Slider */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            {/* Right Header */}
            <div className="mb-4 items-start">
              <h2 className="text-[24px] md:text-4xl font-bold uppercase text-[#333]">
                SẢN PHẨM MỚI
              </h2>
            </div>

            {/* Slider */}
            <div className="relative group/swiper">
              <Swiper
                modules={[Autoplay, Navigation, Pagination]}
                // spaceBetween={24}
                slidesPerView={1}
                loop={featuredProducts.data.length > 3}
                navigation={{
                  nextEl: ".swiper-button-next-custom-featured",
                  prevEl: ".swiper-button-prev-custom-featured",
                }}
                breakpoints={{
                  640: { slidesPerView: 1, spaceBetween: 16 },
                  768: { slidesPerView: 2, spaceBetween: 16 },
                  1024: { slidesPerView: 2, spaceBetween: 120 },
                  1201: { slidesPerView: 2, spaceBetween: 24 },
                }}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                pagination={{ clickable: true }}
                className="!pb-10"
              >
                {featuredProducts.data.map((item) => (
                  <SwiperSlide key={item.id} className="h-full py-2">
                    <CardFeaturedProduct className="cursor-pointer" product={item} />
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Custom Navigation Buttons */}
              {total > 2 && (
                <>
                  <button
                    className="swiper-button-prev-custom-featured absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 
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
                    className="swiper-button-next-custom-featured absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 z-10 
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
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { bannerKeys } from "@/constants/values.constant";
import { Link } from "react-router-dom";
import { useBanner } from "@/hooks/useBanner";
import "swiper/css";

function getImageSrc(path?: string) {
  if (!path) return "/default-banner.jpg";
  if (/^(https?:)?\/\//i.test(path)) return path;
  return path;
}

export default function SectionTwoHome() {
  const banners = useBanner(bannerKeys.bannerMainHome);
  const [activeIndex, setActiveIndex] = useState(0);

  if (!Array.isArray(banners) || banners.length === 0) return null;

  return (
    <section className="relative overflow-hidden bg-[#f3f3f3] mb-1 md:mb-2 lg:mb-3">
      <Swiper
        loop
        modules={[Autoplay]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        onSlideChange={(swiper: SwiperType) => setActiveIndex(swiper.realIndex)}
        className="relative"
      >
        {banners.map((item) => {
          const imageSrc = getImageSrc(item.picture);

          return (
            <SwiperSlide key={item.id}>
              <div className="relative h-[72vh] min-h-[620px] w-full overflow-hidden md:h-[88vh]">
                {item.type === "video" ? (
                  <video
                    src={imageSrc}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover"
                  >
                    <source src={imageSrc} type="video/mp4" />
                  </video>
                ) : (
                  <img
                    src={imageSrc}
                    alt={item.title}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "/default-banner.jpg";
                    }}
                  />
                )}

                <div className="absolute inset-0 bg-white/10" />
                <div className="absolute inset-0 bg-gradient-to-b from-white/15 via-transparent to-transparent" />

                <div className="absolute inset-0 z-10">
                  <div className="mx-auto flex h-full max-w-7xl items-start justify-center px-4 pt-24 text-center md:px-6 md:pt-28 lg:px-8 lg:pt-32">
                    <div className="max-w-4xl text-black">
                      <h1 className="mx-auto max-w-4xl text-4xl font-semibold leading-[0.95] tracking-[-0.04em] md:text-6xl lg:text-[68px]">
                        {item.title || "Spring Sale Final Deals Save Up to 69%"}
                      </h1>

                      <p className="mt-5 text-lg font-medium text-black md:text-[20px]">
                        {item.description ||
                          "Bonus Gifts & Rewards | Flash Sale Ends In"}
                      </p>

                      <div className="mt-5 flex justify-center">
                        <Link
                          to="#"
                          className="rounded px-8 py-3 text-sm font-semibold uppercase tracking-widest text-white shadow-md
                          bg-black
                          hover:bg-gradient-to-r hover:from-[#00BEFA] hover:to-[#00C389]
                          transition-all duration-300"
                        >
                          Khám Phá Ngay
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </section>
  );
}
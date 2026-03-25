import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { bannerKeys } from "@/constants/values.constant";
import { useBanner } from "@/hooks/useBanner";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Link } from "react-router-dom";

export default function Banner() {
  const banners = useBanner(bannerKeys.bannerMainHome);

  if (!Array.isArray(banners) || banners.length === 0) return null;

  return (
    <Swiper
      loop
      pagination={{ clickable: true }}
      modules={[Autoplay, Pagination, Navigation]}
      className="mySwiper"
      autoplay={{ delay: 5000, disableOnInteraction: false }}
    >
      {banners.map((item) => (
        <SwiperSlide key={item.id}>
          <Link to={`${item.link}`} target={item.target}>
            <div className="relative w-full h-screen overflow-hidden bg-gray-900">
              {item.type === "image" ? (
                <img
                  src={item.picture}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              ) : (
                <video
                  src={item.picture}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <source src={item.picture} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              )}
            </div>
          </Link>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

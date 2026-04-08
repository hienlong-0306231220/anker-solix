import CardProduct from "@/components/common/CardProduct";
import { useGetRelatedProducts } from "@/features/product.feature";
import { getValidData } from "@/lib/common.until";
import { useParams } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
export default function RelatedProducts() {
  const { slug = "" } = useParams<{ slug: string }>();
  const { data } = useGetRelatedProducts(slug);
  const isValid = getValidData(data);

  return (
    <>
      {isValid && isValid.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <h2 className="mb-4 text-xl font-bold text-gray-900 sm:mb-5">
            Sản phẩm liên quan
          </h2>
          <div>
            <Swiper
              loop
              spaceBetween={16}
              slidesPerView={2}
              slidesPerGroup={2}
              breakpoints={{
                640: { slidesPerView: 2, slidesPerGroup: 2, spaceBetween: 24 },
                768: { slidesPerView: 3, slidesPerGroup: 3, spaceBetween: 24 },
                1024: { slidesPerView: 4, slidesPerGroup: 4, spaceBetween: 24 },
              }}
              pagination={{ clickable: true }}
              modules={[Autoplay, Pagination, Navigation]}
              className="!pb-10 !pt-2"
              autoplay={{ delay: 5000, disableOnInteraction: false }}
            >
              {isValid.map((item) => (
                <SwiperSlide key={item.id}>
                  <CardProduct key={item.id} product={item} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>
      )}
    </>
  );
}

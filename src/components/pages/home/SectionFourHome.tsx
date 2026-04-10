import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { useBanner } from "@/hooks/useBanner";
import { bannerKeys, urlImage } from "@/constants/values.constant";
import type { IAdvertise } from "@/interfaces/model/IAdvertise.interface";

function getImageSrc(path?: string) {
  if (!path) return "/default-banner.jpg";

  if (/^(https?:)?\/\//i.test(path)) return path;

  const cleanPath = String(path).replace(/^\/+/, "");
  return `${urlImage}${cleanPath}`;
}

export default function SectionFourHome() {
  const [active, setActive] = useState<"whole" | "essential">("whole");

  const bannerData = useBanner(
    bannerKeys.bannerMainHome
  ) as IAdvertise[] | null;

  const banners = useMemo(() => {
    if (!Array.isArray(bannerData)) return [];
    return bannerData;
  }, [bannerData]);

  const wholeBanner = banners[0] || null;
  const essentialBanner = banners[1] || banners[0] || null;

  const currentBanner = active === "whole" ? wholeBanner : essentialBanner;

  if (!currentBanner) return null;

  return (
    <section className="bg-[#f3f3f3] py-8 md:py-16 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-3 md:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-center text-[28px] font-semibold leading-[1.15] tracking-tight text-black md:mb-8 md:text-4xl"
        >
          SOLIX – Giải pháp năng lượng cho ngôi nhà bạn
        </motion.h2>

        <motion.div
          key={currentBanner.id ?? currentBanner.picture}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
          className="overflow-hidden rounded-none md:rounded-lg"
        >
          <img
            src={getImageSrc(currentBanner.picture)}
            alt={currentBanner.title || "Home Power"}
            className="h-[220px] w-full object-cover sm:h-[280px] md:h-auto"
            onError={(e) => {
              e.currentTarget.src = "/default-banner.jpg";
            }}
          />
        </motion.div>

        {/* MOBILE */}
        <div className="mt-2 grid grid-cols-2 md:hidden">
          <button
            type="button"
            onClick={() => setActive("whole")}
            className="text-left"
          >
            <h3
              className={`pb-3 pt-4 text-center text-[12px] font-[500] leading-[18px] transition-colors ${active === "whole" ? "text-black" : "text-black/50"
                }`}
            >
              Dự phòng cho toàn bộ ngôi nhà
            </h3>

            <div
              className={`h-[2px] w-full transition-colors ${active === "whole" ? "bg-[#00AEEF]" : "bg-[#e5e5e5]"
                }`}
            />
          </button>

          <button
            type="button"
            onClick={() => setActive("essential")}
            className="text-left"
          >
            <h3
              className={`pb-3 pt-4 text-center text-[12px] font-[500] leading-[18px] transition-colors ${active === "essential" ? "text-black" : "text-black/50"
                }`}
            >
              Nguồn điện dự phòng thiết yếu
            </h3>

            <div
              className={`h-[2px] w-full transition-colors ${active === "essential" ? "bg-[#00AEEF]" : "bg-[#e5e5e5]"
                }`}
            />
          </button>
        </div>

        <div className="pt-[20px] md:hidden">
          {active === "whole" ? (
            <p className="text-left text-[14px] font-[600] leading-[24px] text-black">
              Anker SOLIX E10 chủ động giám sát thời tiết khắc nghiệt và tự động sạc bằng năng lượng mặt trời cũng như từ lưới điện. Trong trường hợp mất điện, thiết bị chuyển sang chế độ dự phòng một cách liền mạch và gửi thông báo kịp thời. Nó ưu tiên và cân bằng nguồn điện cho tối đa 12 mạch, giúp các thiết bị thiết yếu của bạn luôn hoạt động dễ dàng.
            </p>
          ) : (
            <p className="text-left text-[14px] font-[600] leading-[24px] text-black">
              Kích hoạt thủ công công tắc chuyển mạch để dự phòng cho ngôi nhà của bạn bằng trạm điện di động Anker SOLIX. Giữ cho các thiết bị thiết yếu luôn có điện trong thời gian mất điện, bao gồm hệ thống chiếu sáng toàn bộ ngôi nhà, tủ lạnh hoạt động lâu dài, và máy điều hòa cửa sổ để duy trì sự thoải mái cơ bản.
            </p>
          )}
        </div>

        {/* DESKTOP */}
        <div className="mt-8 hidden gap-6 md:grid md:grid-cols-2 md:gap-10">
          <div>
            <button
              type="button"
              onClick={() => setActive("whole")}
              className="w-full text-left"
            >
              <h3
                className={`text-base font-semibold transition-colors md:text-[22px] ${active === "whole" ? "text-black" : "text-black/55"
                  }`}
              >
                Dự phòng cho toàn bộ ngôi nhà
              </h3>

              <div
                className={`mt-4 h-[2px] w-full transition-colors ${active === "whole" ? "bg-[#00AEEF]" : "bg-[#d9d9d9]"
                  }`}
              />
            </button>

            <p
              className={`mt-[20px] text-left text-[16px] font-[600] leading-[24px]${active === "whole"
                  ? "font-medium text-black"
                  : "font-normal text-black/45"
                }`}
            >
              Anker SOLIX E10 chủ động giám sát thời tiết khắc nghiệt và tự động sạc bằng năng lượng mặt trời cũng như từ lưới điện. Trong trường hợp mất điện, thiết bị chuyển sang chế độ dự phòng một cách liền mạch và gửi thông báo kịp thời. Nó ưu tiên và cân bằng nguồn điện cho tối đa 12 mạch, giúp các thiết bị thiết yếu của bạn luôn hoạt động dễ dàng.  
            </p>
          </div>

          <div>
            <button
              type="button"
              onClick={() => setActive("essential")}
              className="w-full text-left"
            >
              <h3
                className={`text-base font-semibold transition-colors md:text-[22px] ${active === "essential" ? "text-black" : "text-black/55"
                  }`}
              >
                Nguồn điện dự phòng thiết yếu
              </h3>

              <div
                className={`mt-4 h-[2px] w-full transition-colors ${active === "essential" ? "bg-[#00AEEF]" : "bg-[#d9d9d9]"
                  }`}
              />
            </button>

            <p
              className={`mt-[20px] text-left text-[16px] font-[600] leading-[24px] ${active === "essential"
                  ? "font-medium text-black"
                  : "font-normal text-black/45"
                }`}
            >
              Kích hoạt thủ công công tắc chuyển mạch để dự phòng cho ngôi nhà của bạn bằng trạm điện di động Anker SOLIX. Giữ cho các thiết bị thiết yếu luôn có điện trong thời gian mất điện, bao gồm hệ thống chiếu sáng toàn bộ ngôi nhà, tủ lạnh hoạt động lâu dài, và máy điều hòa cửa sổ để duy trì sự thoải mái cơ bản.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { bannerKeys } from "@/constants/values.constant";
import { useBanner } from "@/hooks/useBanner";

function isExternalLink(url?: string) {
  return !!url && /^(https?:)?\/\//i.test(url);
}

function getImageSrc(path?: string) {
  if (!path) return "/default-banner.jpg";
  if (/^(https?:)?\/\//i.test(path)) return path;
  return path;
}

export default function SectionSixHome() {
  const banners = useBanner(bannerKeys.bannerMainHome);
  const items = useMemo(
    () => (Array.isArray(banners) ? banners : []),
    [banners]
  );
  const [activeIndex, setActiveIndex] = useState(0);

  if (!items.length) return null;

  return (
    <section className="bg-[#f3f3f3] py-8 md:py-10 lg:py-12">
      <div className="mx-auto w-full max-w-[1600px] px-6 md:px-8 lg:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="text-[34px] font-semibold leading-none tracking-[-0.045em] text-black md:text-[52px] lg:text-[64px]"
        >
          Discover More Solutions for You
        </motion.h2>

        <div className="mt-8 flex h-[320px] justify-center gap-3 md:h-[380px] md:gap-4 lg:h-[460px]">
          {items.map((item, index) => {
            const isActive = index === activeIndex;
            const imageSrc = getImageSrc(item.picture);

            const commonClass =
              "group relative h-full shrink-0 overflow-hidden transition-all duration-500 ease-in-out";

            const activeClass = "w-[430px] md:w-[570px] lg:w-[730px]";
            const inactiveClass = "w-[46px] md:w-[56px] lg:w-[66px]";
            const content = (
              <>
                <img
                  src={imageSrc}
                  alt={item.title}
                  className="h-full w-full object-cover"
                  draggable={false}
                  onError={(e) => {
                    e.currentTarget.src = "/default-banner.jpg";
                  }}
                />

                <div
                  className={`absolute inset-0 transition-all duration-500 ${
                    isActive
                      ? "bg-gradient-to-t from-black/70 via-black/10 to-transparent"
                      : "bg-black/20"
                  }`}
                />

                {isActive && (
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 md:p-8 lg:p-10">
                    <div className="max-w-[680px]">
                      <h3 className="text-[26px] font-semibold leading-[1.05] tracking-[-0.04em] text-white md:text-[38px] lg:text-[46px]">
                        {item.title}
                      </h3>

                      {item.description && (
                        <p className="mt-3 max-w-[650px] text-[15px] leading-7 text-white/95 md:text-[17px] lg:text-[18px]">
                          {item.description}
                        </p>
                      )}
                    </div>

                    <span className="inline-flex h-[56px] min-w-[160px] items-center justify-center bg-white px-7 text-[16px] font-medium text-black transition duration-300 group-hover:bg-black group-hover:text-white md:h-[64px] md:min-w-[180px] md:text-[18px]">
                      Learn More
                    </span>
                  </div>
                )}
              </>
            );

            if (!item.link) {
              return (
                <motion.button
                  key={item.id ?? index}
                  type="button"
                  layout
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`${commonClass} ${
                    isActive ? activeClass : inactiveClass
                  }`}
                >
                  {content}
                </motion.button>
              );
            }

            if (isExternalLink(item.link)) {
              return (
                <motion.a
                  key={item.id ?? index}
                  layout
                  href={item.link}
                  target={item.target || "_self"}
                  rel="noreferrer"
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`${commonClass} ${
                    isActive ? activeClass : inactiveClass
                  }`}
                >
                  {content}
                </motion.a>
              );
            }

            return (
              <motion.a
                key={item.id ?? index}
                layout
                href={item.link}
                target={item.target || "_self"}
                onMouseEnter={() => setActiveIndex(index)}
                className={`${commonClass} ${
                  isActive ? activeClass : inactiveClass
                }`}
              >
                {content}
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
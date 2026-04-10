import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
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
    () => (Array.isArray(banners) ? banners.slice(0, 6) : []),
    [banners]
  );

  const [activeIndex, setActiveIndex] = useState(0);

  if (!items.length) return null;

  const renderCardContent = (
    item: any,
    isMobile = false,
    isActive = true
  ) => (
    <>
      <img
        src={getImageSrc(item.picture)}
        alt={item.title || "banner"}
        className="h-full w-full object-cover"
        draggable={false}
        onError={(e) => {
          e.currentTarget.src = "/default-banner.jpg";
        }}
      />

      <div
        className={`absolute inset-0 ${isMobile || isActive
          ? "bg-gradient-to-t from-black/65 via-black/15 to-transparent"
          : "bg-black/20"
          }`}
      />

      {(isMobile || isActive) && (
        <div className="absolute inset-x-0 bottom-0 p-5 md:p-8 lg:p-10">
          <h3
            className={`font-semibold tracking-[-0.03em] text-white ${isMobile
              ? "text-[18px] leading-[1.1]"
              : "text-[26px] leading-[1.05] md:text-[38px] lg:text-[46px]"
              }`}
          >
            {item.title}
          </h3>

          {item.description && (
            <p
              className={`mt-2 max-w-[650px] text-white/95 ${isMobile
                ? "text-[12px] leading-5"
                : "text-[15px] leading-7 md:text-[17px] lg:text-[18px]"
                }`}
            >
              {item.description}
            </p>
          )}

          <span
            className={`mt-4 inline-flex items-center justify-center bg-white font-medium text-black transition duration-300 ${isMobile
              ? "h-[44px] min-w-[138px] px-5 text-[15px]"
              : "h-[56px] min-w-[160px] px-7 text-[16px] md:h-[64px] md:min-w-[180px] md:text-[18px]"
              }
              group-hover:bg-gradient-to-r group-hover:from-[#00BEFA] group-hover:to-[#00C389] group-hover:text-white
              `}
          >
            Learn More
          </span>
        </div>
      )}
    </>
  );

  const renderLinkWrapper = (
    item: any,
    content: React.ReactNode,
    className: string,
    extraProps?: Record<string, any>
  ) => {
    if (!item.link) {
      return (
        <button type="button" className={className} {...extraProps}>
          {content}
        </button>
      );
    }

    if (isExternalLink(item.link)) {
      return (
        <a
          href={item.link}
          target={item.target || "_self"}
          rel="noreferrer"
          className={className}
          {...extraProps}
        >
          {content}
        </a>
      );
    }

    return (
      <Link to={item.link} className={className} {...extraProps}>
        {content}
      </Link>
    );
  };

  return (
    <section className="overflow-hidden bg-[#f3f3f3] py-8 md:py-10 lg:py-12">
      <div className="mx-auto w-full max-w-[1600px] px-4 md:px-8 lg:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="text-[18px] font-semibold leading-[1.08] tracking-[-0.04em] text-black sm:text-[22px] md:text-[52px] lg:text-[64px]"
        >
          Khám phá thêm giải pháp dành cho bạn
        </motion.h2>

        {/* MOBILE: kéo ngang giống Anker */}
        <div className="mt-5 md:hidden">
          <div className="hide-scrollbar -mx-4 overflow-x-auto px-4">
            <div className="flex w-max gap-3">
              {items.map((item, index) => (
                <div key={item.id ?? index} className="w-[78vw] max-w-[320px] shrink-0">
                  {renderLinkWrapper(
                    item,
                    renderCardContent(item, true, true),
                    "group relative block h-[400px] overflow-hidden bg-black"
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* DESKTOP/TABLET: accordion */}
        <div className="mt-8 hidden h-[380px] justify-center gap-4 md:flex lg:h-[460px]">
          {items.map((item, index) => {
            const isActive = index === activeIndex;

            const commonClass =
              "group relative h-full shrink-0 overflow-hidden transition-all duration-500 ease-in-out";
            const activeClass = "w-[570px] lg:w-[730px]";
            const inactiveClass = "w-[56px] lg:w-[66px]";

            return (
              <motion.div
                key={item.id ?? index}
                layout
                onMouseEnter={() => setActiveIndex(index)}
                className={`${commonClass} ${isActive ? activeClass : inactiveClass
                  }`}
              >
                {renderLinkWrapper(
                  item,
                  renderCardContent(item, false, isActive),
                  "block h-full w-full"
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
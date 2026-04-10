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
    <section className="bg-[#f3f3f3] py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-4 md:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 text-center text-2xl font-semibold tracking-tight text-black md:text-4xl"
        >
          Power Your Home, the SOLIX Way
        </motion.h2>

        <motion.div
          key={currentBanner.id ?? currentBanner.picture}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
          className="overflow-hidden rounded-lg"
        >
          <img
            src={getImageSrc(currentBanner.picture)}
            alt={currentBanner.title || "Home Power"}
            className="w-full object-cover"
            onError={(e) => {
              e.currentTarget.src = "/default-banner.jpg";
            }}
          />
        </motion.div>

        <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-10">
          <div
            onClick={() => setActive("whole")}
            className="cursor-pointer"
          >
            <h3
              className={`text-base font-semibold transition-colors md:text-lg ${
                active === "whole" ? "text-black" : "text-black/50"
              }`}
            >
              Whole-Home Backup
            </h3>

            <div
              className={`mt-2 h-[2px] w-full transition-colors ${
                active === "whole" ? "bg-primary" : "bg-gray-300"
              }`}
            />

            <p className="mt-4 text-sm leading-7 text-black/70 md:text-base">
              Anker SOLIX E10 proactively monitors severe weather and auto-charges
              via solar and grid. During outages, it seamlessly switches to backup
              and sends timely reminders. It prioritises and balances power across
              up to 12 circuits, keeping your essentials running effortlessly.
            </p>
          </div>

          <div
            onClick={() => setActive("essential")}
            className="cursor-pointer"
          >
            <h3
              className={`text-base font-semibold transition-colors md:text-lg ${
                active === "essential" ? "text-black" : "text-black/50"
              }`}
            >
              Essential Power Backup
            </h3>

            <div
              className={`mt-2 h-[2px] w-full transition-colors ${
                active === "essential" ? "bg-primary" : "bg-gray-300"
              }`}
            />

            <p className="mt-4 text-sm leading-7 text-black/60 md:text-base">
              Manually activate the transfer switch to back up your home with
              Anker SOLIX portable power stations. Keep essential appliances powered
              during blackouts, including whole-home lighting, extended refrigeration,
              and window AC for basic comfort.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { bannerKeys } from "@/constants/values.constant";
import { useBanner } from "@/hooks/useBanner";
import { CONST_APIS } from "@/constants/apis.constant";

type BannerItem = {
  id?: number;
  title?: string;
  description?: string;
  picture?: string;
  banner?: string;
  link?: string;
  target?: string;
};

function getBaseUrl() {
  return String(CONST_APIS.SERVER_URL || "")
    .replace(/\/api\/member\/?$/, "")
    .replace(/\/api\/?$/, "")
    .replace(/\/+$/, "");
}

function getImageCandidates(path?: string) {
  if (!path) return ["/default-banner.jpg"];

  const raw = String(path).trim();
  if (!raw) return ["/default-banner.jpg"];

  if (/^(https?:)?\/\//i.test(raw)) {
    try {
      const url = new URL(raw);
      const pathname = url.pathname.replace(/^\/+/, "");
      const origin = `${url.protocol}//${url.host}`;

      return [
        raw,
        `${origin}/${pathname}`,
        `${origin}/storage/${pathname}`,
        `${origin}/${pathname.replace(/^uploads\//, "storage/uploads/")}`,
        "/default-banner.jpg",
      ];
    } catch {
      return [raw, "/default-banner.jpg"];
    }
  }

  const baseUrl = getBaseUrl();
  const cleanPath = raw.replace(/^\/+/, "");
  const noUploadsPrefix = cleanPath.replace(/^uploads\//, "");

  return [
    `${baseUrl}/${cleanPath}`,
    `${baseUrl}/storage/${cleanPath}`,
    `${baseUrl}/${cleanPath.replace(/^uploads\//, "storage/uploads/")}`,
    `${baseUrl}/uploads/${noUploadsPrefix}`,
    `${baseUrl}/storage/uploads/${noUploadsPrefix}`,
    "/default-banner.jpg",
  ];
}

function BannerImage({
  path,
  alt,
  className,
}: {
  path?: string;
  alt?: string;
  className?: string;
}) {
  const candidates = useMemo(() => getImageCandidates(path), [path]);
  const [index, setIndex] = useState(0);

  return (
    <img
      src={candidates[index]}
      alt={alt || "banner"}
      className={className}
      onError={() => {
        if (index < candidates.length - 1) {
          setIndex((prev) => prev + 1);
        }
      }}
    />
  );
}

function BannerCard({
  item,
  darkOverlay = true,
}: {
  item?: BannerItem;
  darkOverlay?: boolean;
}) {
  if (!item) return null;

  return (
    <motion.a
      href={item.link || "#"}
      target={item.target || "_self"}
      rel="noreferrer"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65 }}
      className="group relative block overflow-hidden bg-black"
    >
      <div className="relative aspect-[16/11] w-full overflow-hidden">
        <BannerImage
          path={item.picture || item.banner}
          alt={item.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div
          className={`absolute inset-0 ${darkOverlay
              ? "bg-gradient-to-t from-black/30 via-transparent to-transparent"
              : "bg-gradient-to-t from-black/15 via-transparent to-transparent"
            }`}
        />
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-5 text-white md:p-7 lg:p-8">
        <h3 className="max-w-2xl text-2xl font-semibold leading-tight tracking-[-0.03em] md:text-4xl">
          {item.title}
        </h3>
        {item.description && (
          <p className="mt-3 max-w-xl text-sm leading-7 text-white/80 md:text-base">
            {item.description}
          </p>
        )}
      </div>
    </motion.a>
  );
}

export default function SectionThreeHome() {
  const banners = useBanner(bannerKeys.bannerMainHome) as BannerItem[] | null;

  const bannerList = Array.isArray(banners) ? banners : [];

  const topBanners = bannerList.slice(0, 2);
  const bottomBanners = bannerList.slice(2, 4);

  const stats = [
    "Có mặt tại 146 quốc gia",
    "Hơn 200 triệu sản phẩm đã được bán trên toàn thế giới",
    "Tiên phong trong công nghệ sạc suốt 10 năm",
  ];

  return (
    <section className="bg-[#f3f3f3] py-10 md:py-16 lg:py-20">
      <div className="mx-auto max-w-[1800px] px-4 md:px-8 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:items-start lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="max-w-5xl text-[28px] font-bold leading-[0.95] tracking-[-0.04em] text-black sm:text-[34px] md:text-4xl lg:text-[40px] lg:leading-[1.05] lg:tracking-[-0.03em]">
              <span className="block">Anker SOLIX</span>
              <span className="mt-1 block sm:mt-2">
                Nguồn điện dự phòng duy nhất mà bạn cần
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="grid grid-cols-3 gap-3 sm:gap-4 lg:gap-0"
          >
            {stats.map((item, index) => (
              <div
                key={index}
                className="min-w-0 py-1 sm:px-4 lg:border-l lg:border-black/10 lg:first:border-l-0 lg:py-2"
              >
                <p className="max-w-[92px] text-[12px] font-semibold leading-[1.2] tracking-[-0.02em] text-black sm:max-w-[120px] sm:text-[11px] md:max-w-[160px] md:text-[12px] md:leading-5 lg:font-bold lg:text-[12px]">
                  {item}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {topBanners.length > 0 && (
          <div className="mt-10 grid gap-5 lg:grid-cols-2 lg:gap-6">
            <BannerCard item={topBanners[0]} darkOverlay />
            <BannerCard item={topBanners[1]} darkOverlay={false} />
          </div>
        )}

        {bottomBanners.length > 0 && (
          <div className="mt-10 grid gap-5 lg:grid-cols-2 lg:gap-6">
            <BannerCard item={bottomBanners[0]} darkOverlay />
            <BannerCard item={bottomBanners[1]} darkOverlay={false} />
          </div>
        )}
      </div>
    </section>
  );
}
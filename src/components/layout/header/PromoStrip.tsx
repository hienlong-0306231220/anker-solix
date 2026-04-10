import { bannerKeys, urlImage } from "@/constants/values.constant";
import { useBanner } from "@/hooks/useBanner";

function getImageSrc(path?: string) {
  if (!path) return "";
  if (/^(https?:)?\/\//i.test(path)) return path;
  const cleanPath = String(path).replace(/^\/+/, "");
  return `${urlImage}${cleanPath}`;
}

function isExternalLink(url?: string) {
  return !!url && /^(https?:)?\/\//i.test(url);
}

export default function PromoStrip() {
  const banners = useBanner(bannerKeys.bannerMainHome);

  if (!Array.isArray(banners) || banners.length === 0) return null;

  const banner = banners[0];
  const imageSrc = getImageSrc(banner?.picture);
  const link = banner?.link || "#";

  const content = (
    <div className="relative w-full overflow-hidden bg-[#d6e2ea]">
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={banner?.title || "Top banner"}
          className="h-[36px] w-full object-cover desktop:h-[40px]"
        />
      ) : (
        <div className="flex min-h-[52px] items-center justify-center px-4 py-2 text-center desktop:min-h-[64px]">
          <div className="text-[12px] font-medium leading-[1.35] text-[#111111] desktop:text-[14px]">
            {banner?.description || banner?.title || "Banner top header"}
          </div>
        </div>
      )}
    </div>
  );

  if (isExternalLink(link)) {
    return (
      <a href={link} target="_blank" rel="noopener noreferrer" className="block">
        {content}
      </a>
    );
  }

  return (
    <a href={link} className="block">
      {content}
    </a>
  );
}
import { Link } from "react-router-dom";

const BRANDS = [
  { label: "ANKER", href: "/" },
  { label: "ANKER SOLIX", href: "/" },
  { label: "eufy", href: "/" },
  { label: "eufyMake", href: "/" },
  { label: "soundcore", href: "/" },
];

export default function BrandStrip() {
  return (
    <div className="bg-[#03060b] text-white">
      <div className="mx-auto max-w-[1400px]">
        <div className="hidden desktop:flex h-[40px] items-center justify-between px-6 lg:px-8">
          <div className="flex items-center gap-6 text-[13px] font-medium tracking-wide text-white/70">
            {BRANDS.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="transition-colors duration-200 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="text-[14px] font-semibold tracking-wide text-white">
            ANKER Innovations
          </div>
        </div>
      </div>
    </div>
  );
}
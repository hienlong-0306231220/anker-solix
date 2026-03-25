import Breadcrumb from "@/components/common/Breadcrumb";
import { bannerKeys } from "@/constants/values.constant";
import { useBanner } from "@/hooks/useBanner";

export default function Banner() {
  const banner = useBanner(bannerKeys.bannerLogin, 0);

  if (!banner || Array.isArray(banner)) {
    return null;
  }
  return (
    <div
      className="bg-center bg-no-repeat bg-cover h-[250px]    w-full"
      style={{
        backgroundImage: `url(${banner.picture})`,
      }}
    >
      <div className="mx-auto max-w-7xl h-full">
        <div className="flex flex-col items-start justify-center gap-4 h-full">
          <div>
            {" "}
            <h2 className="text-primary font-extrabold text-4xl ">
              Trang đăng nhập
            </h2>
          </div>
          <Breadcrumb
            className="text-primary "
            items={[
              {
                label: "Đăng nhập",
                href: "/login",
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
}

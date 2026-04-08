import { useEffect } from "react";
import Banner from "@/components/pages/home/Banner";
import SectionTwoHome from "@/components/pages/home/SectionTwoHome";
import SectionThreeHome from "@/components/pages/home/SectionThreeHome";
import SectionFourHome from "@/components/pages/home/SectionFourHome";
import SectionFiveHome from "@/components/pages/home/SectionFiveHome";
import SectionSixHome from "@/components/pages/home/SectionSixHome";
import SectionSevenHome from "@/components/pages/home/SectionSevenHome";
import SeoMeta from "@/components/common/SeoMeta";
import { buildSeo } from "@/lib/seo";
import { fetcher } from "@/helpers/fetcher.helper";
import { useStateStore } from "@/stores/useState";
import {brand} from "../../constants/values.constant"
function HomePage() {
  const setBanner = useStateStore((state: any) => state.setBanner);
  
  useEffect(() => {
    const loadBanner = async () => {
      try {
        const brand="ecoflow"
        const res = await fetcher<any>(`advertise?brand=${brand}`);

        console.log("BANNER API:", res);

        const data = res?.data || res;

        if (setBanner && data) {
          setBanner(data);
        }
      } catch (error) {
        console.error("Lỗi load banner:", error);
      }
    };

    loadBanner();
  }, [setBanner]);
  // const title =
  //   "Smart Connection - Nhà Phân Phối Công Nghệ Thông Minh Hàng Đầu Việt Nam";
  // const description =
  //   "SMC (Smart Connection) cung cấp giải pháp Smart Home & IoT chính hãng, tư vấn triển khai trọn gói, bảo hành rõ ràng và giá trị bền vững cho gia đình, doanh nghiệp.";
  // const siteUrl = "https://smartconnection.com.vn";
  // const canonical = `${siteUrl}/`;
  // const ogImage = `${siteUrl}/images/logo.png`;
  // const geoPosition = "10.7746;106.7030";
  // const seo = buildSeo({
  //   defaults: {
  //     title,
  //     description,
  //     canonical,
  //     keywords:
  //       "Smart Connection, SMC, Smart Home, IoT, nhà thông minh, thiết bị thông minh, giải pháp nhà thông minh",
  //     image: ogImage,
  //   },
  //   siteName: "Smart Connection",
  //   extraMeta: [
  //     { name: "geo.region", content: "VN-SG" },
  //     { name: "geo.placename", content: "Quận 1, TP. Hồ Chí Minh" },
  //     { name: "geo.position", content: geoPosition },
  //     { name: "ICBM", content: geoPosition },
  //   ],
  // });

  // const schema = {
  //   "@context": "https://schema.org",
  //   "@graph": [
  //     {
  //       "@type": "WholesaleStore",
  //       "@id": `${siteUrl}/#organization`,
  //       name: "Công ty TNHH Thương mại Kết Nối Thông Minh",
  //       legalName: "Smart Connection Trading Company Limited",
  //       alternateName: ["Smart Connection", "SMC", "SMC Smart Home"],
  //       url: `${siteUrl}/`,
  //       logo: {
  //         "@type": "ImageObject",
  //         url: `${siteUrl}/images/logo.png`,
  //         width: 112,
  //         height: 112,
  //       },
  //       image: {
  //         "@type": "ImageObject",
  //         url: `${siteUrl}/images/logo.png`,
  //         width: 1200,
  //         height: 630,
  //       },
  //       description:
  //         "Nhà phân phối sản phẩm công nghệ thông minh hàng đầu tại Việt Nam. SMC cam kết đáp ứng tối đa yêu cầu của khách hàng bằng những giải pháp phù hợp và công nghệ tiên tiến nhất.",
  //       taxID: "0317150808",
  //       foundingDate: "2022",
  //       priceRange: "$$",
  //       telephone: "0938.869.759",
  //       email: "tienthong@smartconnection.com.vn",
  //       address: {
  //         "@type": "PostalAddress",
  //         streetAddress: "245A Trần Quang Khải, Phường Tân Định, Quận 1",
  //         addressLocality: "Hồ Chí Minh",
  //         postalCode: "700000",
  //         addressCountry: "VN",
  //       },
  //       geo: {
  //         "@type": "GeoCoordinates",
  //         latitude: "10.7936",
  //         longitude: "106.6908",
  //       },
  //       openingHoursSpecification: {
  //         "@type": "OpeningHoursSpecification",
  //         dayOfWeek: [
  //           "Monday",
  //           "Tuesday",
  //           "Wednesday",
  //           "Thursday",
  //           "Friday",
  //           "Saturday",
  //         ],
  //         opens: "08:00",
  //         closes: "17:30",
  //       },
  //       sameAs: [
  //         "https://www.facebook.com/smartconnection.com.vn/?locale=vi_VN",
  //         "https://www.tiktok.com/@smconnection",
  //         "https://www.youtube.com/@smconnection245/shorts",
  //       ],
  //       employee: {
  //         "@type": "Person",
  //         name: "Trịnh Vũ",
  //         jobTitle: "Giám đốc",
  //         worksFor: {
  //           "@id": `${siteUrl}/#organization`,
  //         },
  //       },
  //     },
  //     {
  //       "@type": "WebSite",
  //       "@id": `${siteUrl}/#website`,
  //       url: `${siteUrl}/`,
  //       name: "Smart Connection",
  //       description: "Nhà phân phối công nghệ thông minh & IoT hàng đầu",
  //       publisher: {
  //         "@id": `${siteUrl}/#organization`,
  //       },
  //       potentialAction: {
  //         "@type": "SearchAction",
  //         target: {
  //           "@type": "EntryPoint",
  //           urlTemplate: `${siteUrl}/?s={search_term_string}`,
  //         },
  //         "query-input": "required name=search_term_string",
  //       },
  //     },
  //   ],
  // };

  return (
    //   <div className="App">
    //     <SeoMeta {...seo} jsonLd={schema} />

    //     <section className="mx-auto max-w-7xl px-4 py-6 hidden">
    //       <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">
    //         Công Ty TNHH Thương Mại Kết Nối Thông Minh (Smart Connection)
    //       </h1>
    //       <div className="mt-4 space-y-2">
    //         <h2 className="text-xl font-semibold text-gray-900">
    //           Giải Pháp Nhà Thông Minh & IoT Tiên Tiến
    //         </h2>
    //         <h2 className="text-xl font-semibold text-gray-900">
    //           Sản Phẩm Công Nghệ Phân Phối Chính Hãng
    //         </h2>
    //         <h2 className="text-xl font-semibold text-gray-900">
    //           Tại Sao Chọn Smart Connection (SMC)?
    //         </h2>
    //       </div>
    //       <div className="mt-3 flex flex-wrap gap-2 text-sm text-gray-600">
    //         <h3 className="px-3 py-1 rounded-full bg-gray-100">
    //           Camera An Ninh
    //         </h3>
    //         <h3 className="px-3 py-1 rounded-full bg-gray-100">
    //           Khóa Cửa Thông Minh
    //         </h3>
    //         <h3 className="px-3 py-1 rounded-full bg-gray-100">
    //           Hệ Thống Chiếu Sáng
    //         </h3>
    //         <h3 className="px-3 py-1 rounded-full bg-gray-100">
    //           Đối Tác Của Chúng Tôi
    //         </h3>
    //       </div>
    //     </section>


    //   </div>
    <main className="bg-white">
      <Banner />
      <SectionTwoHome />
      <SectionThreeHome />
      <SectionFourHome />
      <SectionFiveHome />
      <SectionSixHome />
      <SectionSevenHome />
    </main>
  );
}

export default HomePage;

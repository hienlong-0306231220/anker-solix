import { useParams } from "react-router-dom";
import { Calendar, CalendarClock, CalendarDays, Tag, User } from "lucide-react";
import Breadcrumb from "@/components/common/Breadcrumb";
import NotFound from "@/components/common/NotFound";
import Post from "@/components/common/Post";
import SeoMeta from "@/components/common/SeoMeta";
import {
  usePromotionDetail,
  usePromotionMeta,
  usePromotionSchema,
} from "@/features/promotion.feature";
import { getValidData } from "@/lib/common.until";
import { buildSeo } from "@/lib/seo";
import PageLoader from "@/components/common/PageLoader";

export default function PromotionDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data, isLoading, isError } = usePromotionDetail(slug || "");
  const { data: metaData } = usePromotionMeta(slug || "");
  const { data: schemaData } = usePromotionSchema(slug || "");


  const detailData = getValidData(data);
  const meta = getValidData(metaData);
  const schemaRaw = getValidData(schemaData);

  const promotion = detailData?.items;
  const breadcrumb = detailData?.breadcrumb || [];

  if (isLoading) {
    return (
      <PageLoader />
    );
  }

  if (isError || !promotion) {
    return <NotFound code={data?.error_code} message={data?.message} />;
  }

  const seo = buildSeo({
    meta,
    defaults: {
      title: promotion.title,
      description: "",
      canonical: typeof window !== "undefined" ? window.location.href : "",
      image: promotion.picture,
    },
    ogType: "article",
  });

  const schema = schemaRaw
    ? [schemaRaw.newsArticle, schemaRaw.breadcrumb]
    : undefined;

  return (
    <div className="container bg-white py-12 max-w-7xl p-4 mx-auto md:my-5">
      <SeoMeta {...seo} jsonLd={schema} />
      <Breadcrumb items={breadcrumb} className="mb-6" />

      <div className="mx-auto max-w-4xl">
        <header className="mb-8">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 leading-tight">
            {promotion.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-6">
            <span className="flex items-center gap-1">
              <Calendar size={16} />
              {promotion.createdAt}
            </span>
            <span className="flex items-center gap-1">
              <User size={16} />
              {promotion.author}
            </span>
            <span className="flex items-center gap-1 text-primary">
              <Tag size={16} />
              {promotion.categoryName}
            </span>
          </div>

          <div className="rounded-lg bg-blue-50 p-4 border border-blue-100">
            <p className="mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Thời gian áp dụng:
            </p>
            <div className="flex flex-col gap-2 text-sm font-medium text-gray-700">
              <div className="flex items-center gap-2">
                <CalendarDays size={16} color="#3a85c9" strokeWidth={2} />
                <span>Bắt đầu: {promotion.startDate}</span>
              </div>
              <div className="flex items-center gap-2">
                <CalendarClock size={16} color="#ef4444" strokeWidth={2} />
                <span className={promotion.isExpired ? "text-red-500" : ""}>
                  Kết thúc: {promotion.endDate}
                </span>
              </div>
            </div>
          </div>
        </header>

        <Post data={promotion.content} />
      </div>
    </div>
  );
}

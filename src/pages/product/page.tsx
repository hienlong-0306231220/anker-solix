import Breadcrumb from "@/components/common/Breadcrumb";
import ProductDetailPage from "@/components/pages/detailProduct/ProductDetailPage";
import {
  useGetOptionsProduct,
  useGetProduct,
  useGetMetaProduct,
  useGetProductSchema,
} from "@/features/product.feature";
import { getValidData } from "@/lib/common.until";
import SeoMeta from "@/components/common/SeoMeta";
import { buildSeo } from "@/lib/seo";
import NotFound from "@/components/common/NotFound";
import { useParams } from "react-router-dom";
import PageLoader from "@/components/common/PageLoader";

export default function ProductPage() {
  const { slug = "" } = useParams<{ slug: string }>();

  const { data: productData, isLoading, isError } = useGetProduct(slug);
  const { data: metaData } = useGetMetaProduct(slug);
  const { data: schemaData } = useGetProductSchema(slug);

  // Chỉ fetch khi có optionId
  const { data: optionsData } = useGetOptionsProduct(slug, undefined);


  const valid = getValidData(productData);
  const meta = getValidData(metaData);
  const schemaRaw = getValidData(schemaData);

  if (isLoading) return <PageLoader />;

  if (isError || !valid) {
    return <NotFound code={productData?.error_code} message={productData?.message} />;
  }

  const seo = buildSeo({
    meta,
    defaults: {
      title: valid.product.name,
      description: valid.product.shortDescription,
      canonical:
        valid.product.url ||
        (typeof window !== "undefined" ? window.location.href : ""),
      image: valid.product.picture,
    },
    ogType: "product",
  });
  const schema = schemaRaw
    ? [schemaRaw.product, schemaRaw.breadcrumb]
    : undefined;

  return (
    <div className="bg-gray-50">
      <div className="container w-full min-h-screen p-4 mx-auto">
        <SeoMeta {...seo} jsonLd={schema} />

        <div className="mx-auto max-w-7xl md:my-10">
          <Breadcrumb items={valid.breadcrumb ?? []} />
          <ProductDetailPage
            product={valid.product}
            options={getValidData(optionsData) ?? []}
          />
        </div>
      </div>
    </div>
  );
}

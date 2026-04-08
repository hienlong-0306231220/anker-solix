
import { useState } from "react";
import { IOption, IProduct } from "@/interfaces/model/IProduct.interface";
import Post from "@/components/common/Post";

import Property from "@/components/pages/detailProduct/Property";
import Gallery from "@/components/pages/detailProduct/Gallery";
import RelatedProducts from "@/components/pages/detailProduct/RelatedProducts";
import ProductInfo from "@/components/pages/detailProduct/ProductInfo";

export default function ProductDetailPage({
  product,
  options,
}: {
  product: IProduct;
  options: IOption[];
}) {
  const [activeTab, setActiveTab] = useState<string>("description");


  return (
    <div className="space-y-10">
      <section className="mt-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4 lg:p-6">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,58%)_minmax(0,42%)] lg:gap-8">
          <div className="h-fit lg:sticky lg:top-24">
            <Gallery data={product} />
          </div>

          <div className="h-fit lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:pr-1 lg:pb-4 lg:scrollbar-thin lg:scrollbar-thumb-slate-300 lg:scrollbar-track-transparent">
            <ProductInfo options={options} product={product} />
          </div>
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 bg-slate-50/70 px-4 py-3 sm:px-6">
          <nav className="inline-flex rounded-xl bg-white p-1 ring-1 ring-slate-200">
            {[
              { id: "description", label: "Mô tả" },
              { id: "specs", label: "Thông số" },
            ].map((tab) => (
              <button
                type="button"
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors ${activeTab === tab.id
                  ? "bg-primary text-white"
                  : "text-gray-500 hover:bg-slate-100 hover:text-gray-700"
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="min-h-[280px] px-4 py-7 sm:px-6 sm:py-8">
          {/* Description Tab */}
          {activeTab === "description" && (
            product?.description ? (
              <div className="text-[15px] leading-7 text-slate-700">
                <Post data={product.description} />
              </div>
            ) : (
              <div className="py-8 text-center italic text-text_primary">
                Đang cập nhật...
              </div>
            )
          )}

          {/* Specs Tab */}
          {activeTab === "specs" && <Property />}
        </div>
      </section>

      <RelatedProducts />
    </div>
  );
}
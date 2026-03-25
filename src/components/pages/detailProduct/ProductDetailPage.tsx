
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
    <>
      <div className="grid grid-cols-1 gap-4 mt-3 lg:grid-cols-2">
        {/* Gallery */}
        <Gallery data={product} />

        <ProductInfo options={options} product={product} />

      </div>

      {/* Tabs Section */}
      <div className="mt-12">
        <div className="border-b border-gray-200">
          <nav className="flex gap-8">
            {[
              { id: "description", label: "Mô tả" },
              { id: "specs", label: "Thông số" },
            ].map((tab) => (
              <div
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative py-4 cursor-pointer text-sm font-medium transition-colors ${activeTab === tab.id
                  ? "text-primary"
                  : "text-gray-500 hover:text-gray-700"
                  }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                )}
              </div>
            ))}
          </nav>
        </div>

        <div className="py-8">
          {/* Description Tab */}
          {activeTab === "description" && (
            product?.description ? (
              <Post data={product.description} />
            ) : (
              <div className="text-text_primary italic text-center py-8">
                Đang cập nhật...
              </div>
            )
          )}

          {/* Specs Tab */}
          {activeTab === "specs" && <Property />}
        </div>
      </div>
      <RelatedProducts />
    </>
  );
}
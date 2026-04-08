"use client";

import { useState, useMemo } from "react";
import { IProduct } from "@/interfaces/model/IProduct.interface";
import Lightbox from "yet-another-react-lightbox";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";

import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";

export default function Gallery({ data }: { data: IProduct }) {
  // Tạo danh sách ảnh đầy đủ (bao gồm picture và images)
  const allImages = useMemo(() => {
    const imageList = data.images && data.images.length > 0 ? data.images : [];

    // Nếu có picture và chưa có trong images, thêm vào đầu
    if (data.picture && !imageList.some((img) => img.src === data.picture)) {
      return [{ src: data.picture, width: 800, height: 800 }, ...imageList];
    }

    return imageList;
  }, [data.images, data.picture]);

  const [selectedImage, setSelectedImage] = useState<string>(
    allImages[0]?.src || data.picture || "/placeholder.svg",
  );

  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [open, setOpen] = useState(false);

  // Xử lý mở lightbox
  const handleImageClick = (index: number) => {
    setLightboxIndex(index);
    setOpen(true);
  };

  // Xử lý chọn thumbnail
  const handleThumbnailClick = (src: string, index: number) => {
    setSelectedImage(src);
    setLightboxIndex(index);
  };

  // Nếu không có ảnh nào
  if (allImages.length === 0) {
    return (
      <div className="h-fit">
        <div className="space-y-3">
          <div className="relative overflow-hidden rounded-xl bg-gray-100 shadow-sm ring-1 ring-slate-200">
            <div className="aspect-square w-full flex items-center justify-center text-gray-400">
              <span>Không có hình ảnh</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="h-fit">
        <div className="space-y-3">
          {/* Main Image */}
          <div
            className="relative cursor-zoom-in overflow-hidden rounded-xl bg-slate-50 shadow-sm ring-1 ring-slate-200"
            onClick={() =>
              handleImageClick(
                allImages.findIndex((img) => img.src === selectedImage),
              )
            }
          >
            <img
              src={selectedImage}
              alt={data.name}
              className="aspect-square w-full object-cover hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
          </div>

          {/* Thumbnails */}
          {allImages.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2 pt-1 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
              {allImages.map((img, index) => (
                <div
                  key={`${img.src}-${index}`}
                  onClick={() => handleThumbnailClick(img.src, index)}
                  className={`relative flex-shrink-0 cursor-pointer overflow-hidden rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${selectedImage === img.src
                    ? "scale-95 ring-2 ring-primary ring-offset-2"
                    : "ring-1 ring-gray-200 hover:ring-primary/50 hover:scale-105"
                    }`}
                  aria-label={`Xem ảnh ${index + 1} của ${data.name}`}
                >
                  <img
                    src={img.src}
                    alt={`${data.name} - Ảnh ${index + 1}`}
                    className="h-20 w-20 object-cover"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          )}

          {/* Image Counter */}
          {allImages.length > 1 && (
            <div className="text-center text-sm text-gray-500">
              {allImages.findIndex((img) => img.src === selectedImage) + 1} /{" "}
              {allImages.length}
            </div>
          )}
        </div>
      </div>

      {/* Lightbox */}
      <Lightbox
        open={open}
        plugins={[Thumbnails]}
        close={() => setOpen(false)}
        index={lightboxIndex}
        slides={allImages.map((img) => ({
          src: img.src,
          width: img.width,
          height: img.height,
          alt: data.name,
        }))}
        carousel={{
          finite: allImages.length <= 1,
        }}
        controller={{
          closeOnBackdropClick: true,
        }}
        animation={{
          fade: 300,
        }}
        render={{
          buttonPrev: allImages.length <= 1 ? () => null : undefined,
          buttonNext: allImages.length <= 1 ? () => null : undefined,
        }}
      />
    </>
  );
}

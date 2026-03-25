import { IProductFeatured } from "@/interfaces/model/IProductFeatured.interface";
import { Link } from "react-router-dom";


interface CardFeaturedProductProps {
    product: IProductFeatured;
    className?: string;
}


export default function CardFeaturedProduct({ product, className = "" }: CardFeaturedProductProps) {
    return (
        <div
            className={`group relative lg:h-[450px] overflow-hidden rounded-3xl bg-gray-100 transition-all duration-500 hover:shadow-2xl ${className}`}
            style={{ aspectRatio: "3/4" }}
        >
            {/* Background Image */}
            <div className="absolute inset-0 h-full w-full">
                <img
                    src={product.picture}
                    loading="lazy"
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Subtle overlay for text readability if needed */}
                <div className="absolute inset-0 bg-black/5 transition-opacity group-hover:bg-black/10" />
            </div>

            {/* Content Overlay */}
            <div className="relative flex h-full flex-col p-6 md:p-8">
                <div className="flex-1">
                    {product.title && (
                        <p className="mb-2 text-sm font-bold tracking-wide text-primary md:text-base">
                            {product.title}
                        </p>
                    )}
                    <h3 className="mb-2 line-clamp-2 text-xl font-bold text-white md:text-2xl">
                        {product.name}
                    </h3>
                    <p className="line-clamp-3 text-sm font-medium text-white md:text-base">
                        {product.description}
                    </p>
                </div>

                <div className="mt-auto">
                    <Link
                        to={product.url}
                        className="inline-block rounded-full bg-primary border border-primary px-8 py-3 text-base font-bold text-white transition-all duration-300 hover:bg-white hover:text-primary active:scale-95"
                    >
                        Mua ngay
                    </Link>
                </div>
            </div>
        </div>
    );
}

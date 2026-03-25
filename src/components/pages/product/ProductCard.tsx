import { memo } from 'react';
import { Eye, ShoppingBag, Star } from 'lucide-react';

interface ProductCardProps {
    id: number;
    title: string;
    price: number;
    salePrice?: number | null;
    image: string;
    rating: number;
    isSale?: boolean;
    isNew?: boolean;
}

// Cache Intl.NumberFormat at module level for better performance
const priceFormatter = new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
});

// Hoisted formatPrice function - no longer recreated on each render
const formatPrice = (value: number) => priceFormatter.format(value);

// Pre-created star elements to avoid recreation on each render
const filledStarClass = "fill-[#FFC107] text-[#FFC107]";
const emptyStarClass = "fill-[#D1D5DB] text-[#D1D5DB]";

const ProductCard = memo(function ProductCard({
    title,
    price,
    salePrice,
    image,
    rating,
    isSale,
    isNew,
}: ProductCardProps) {
    return (
        <div className="group relative flex flex-col items-center text-center transition-all duration-300 border border-gray-200 hover:shadow-md rounded-xl bg-white overflow-hidden">
            {/* Image Container */}
            <div className="relative w-full aspect-[3/4] overflow-hidden max-w-[240px]">
                {/* Badges */}
                <div className="absolute top-3 left-1 z-10 flex flex-col gap-2">
                    {isSale && salePrice && (
                        <span className="bg-[#ff8655] text-white text-xs font-bold px-2 py-1 rounded">
                            -{Math.round(((price - salePrice) / price) * 100)}%
                        </span>
                    )}
                    {isNew && (
                        <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded">
                            NEW
                        </span>
                    )}
                </div>

                {/* Product Image */}
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Hover Actions - Slide up from bottom */}
                <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center gap-2 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out z-20">
                    <button title="Xem nhanh" className="w-10 h-10 flex items-center justify-center bg-white rounded-full hover:bg-coffee-600 hover:text-white text-black transition-colors shadow-lg">
                        <Eye size={18} strokeWidth={1.5} />
                    </button>
                    <button title="Thêm vào giỏ" className="w-10 h-10 flex items-center justify-center bg-white rounded-full hover:bg-coffee-600 hover:text-white text-black transition-colors shadow-lg">
                        <ShoppingBag size={18} strokeWidth={1.5} />
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="flex flex-col items-center gap-2 w-full p-4">
                {/* Rating - Centered */}
                <div className="flex gap-1">
                    {[0, 1, 2, 3, 4].map((i) => (
                        <Star
                            key={i}
                            size={16}
                            className={i < rating ? filledStarClass : emptyStarClass}
                        />
                    ))}
                </div>

                <h3 className="text-[#1c1c1c] font-medium text-[15px] hover:text-[#ff8655] transition-colors cursor-pointer line-clamp-2">
                    {title}
                </h3>

                {/* Price */}
                <div className="flex items-center gap-2 mt-1">
                    {salePrice ? (
                        <>
                            <span className="text-[#888888] line-through text-[13px] font-normal">{formatPrice(price)}</span>
                            <span className="text-[#c80204] font-bold text-[15px]">{formatPrice(salePrice)}</span>
                        </>
                    ) : (
                        <span className="text-[#c80204] font-bold text-[15px]">{formatPrice(price)}</span>
                    )}
                </div>
            </div>
        </div>
    );
});

export default ProductCard;

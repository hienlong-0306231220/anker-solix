import { IReview } from "@/interfaces/model/IReview.interface";
import { Star } from "lucide-react";
import { Link } from "react-router-dom";

interface CardReviewProps {
    review: IReview;
    className?: string;
}

export default function CardReview({ review, className = "" }: CardReviewProps) {
    return (
        <div
            className={`relative w-full overflow-hidden rounded-2xl bg-gray-200 ${className}`}
            style={{ aspectRatio: "4/5" }}
        >
            {/* Background Review Image */}
            <img
                src={review.reviewImages}
                loading="lazy"
                alt="Review"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />

            {/* Product Overlay (Top Right) */}
            <Link
                to={`san-pham/${review.productUrl}`}
                className="absolute right-4 top-4 flex h-20 w-20 items-center justify-center rounded-xl bg-white p-2 shadow-lg transition-transform hover:scale-110 md:h-24 md:w-24"
            >
                <img
                    src={review.picture}
                    loading="lazy"
                    alt={review.productName}
                    className="h-full w-full object-contain"
                />
            </Link>

            {/* Bottom Content: Stars & Review Text */}
            <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-2">
                {/* Stars */}
                <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                        <Star
                            key={i}
                            size={20}
                            className={`${i < review.star ? "fill-yellow-400 text-yellow-400" : "fill-gray-300 text-gray-300"}`}
                        />
                    ))}
                </div>

                {/* Review Content */}
                <p className="text-white text-lg font-medium line-clamp-3">
                    {review.reviewContent}
                </p>
            </div>
        </div>
    );
}

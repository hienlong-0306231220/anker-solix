import { Badge } from "@/components/ui/badge";
import { urlImage } from "@/constants/values.constant";
import { IOrderProduct } from "@/interfaces/model/IOrder.interface";
import { formatPrice } from "@/lib/common.until";
import { motion } from 'framer-motion'
import { Link } from "react-router-dom";

export const OrderItem = ({ item, index }: { item: IOrderProduct; index: number }) => (
    <motion.div
        initial={{
            opacity: 0,
            y: 10,
        }}
        animate={{
            opacity: 1,
            y: 0,
        }}
        transition={{
            delay: index * 0.05,
        }}
        className="flex gap-4 py-4"
    >
        <div className="relative flex-shrink-0">
            <Link
                to={`/san-pham/${item.slug}`}
                className="block w-16 h-16 rounded-xl border border-slate-200 bg-white p-1.5 shadow-[0_6px_18px_rgba(0,0,0,0.08)] transition-all hover:shadow-[0_8px_22px_rgba(0,0,0,0.12)]"
            >
                <img
                    src={urlImage + item.picture}
                    alt={item.name}
                    className="w-full h-full rounded-md object-cover bg-slate-50"
                />
            </Link>
            <Badge className="absolute -top-2 -right-2 h-5 min-w-5 px-1.5 p-0 flex items-center justify-center text-xs bg-black text-white shadow-sm">
                {item.quantity}
            </Badge>
        </div>
        <div className="flex-1 min-w-0">
            <Link
                to={`/san-pham/${item.slug}`}
                className="font-medium text-text_primary text-[15px] leading-tight line-clamp-2 transition-colors hover:text-primary"
            >
                {item.name}
            </Link>
            {item?.selectedOptions?.length > 0 && (
                <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1 text-xs text-text_primary/70">
                    {item?.selectedOptions.map((opt) => (
                        <span
                            key={`${opt.optionId}-${opt.valueId}`}
                        >
                            {opt.name}
                            {opt.price > 0 && (
                                <span className="ml-1 text-primary">
                                    (+{formatPrice(opt.price)})
                                </span>
                            )}
                        </span>
                    ))}
                </div>
            )}
            {item.options && item.selectedOptions.length === 0 && (
                <p className="text-xs text-text_primary mt-1">{item.options}</p>
            )}
            <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-text_primary">
                    {formatPrice(item.price)} × {item.quantity}
                </span>
                <span className="font-semibold text-sm text-text_primary">
                    {formatPrice(item.total)}
                </span>
            </div>
        </div>
    </motion.div>
)
export default OrderItem;
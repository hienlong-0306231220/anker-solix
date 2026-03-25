import { Badge } from "@/components/ui/badge";
import { urlImage } from "@/constants/values.constant";
import { IOrderProduct } from "@/interfaces/model/IOrder.interface";
import { formatPrice } from "@/lib/common.until";
import { motion } from 'framer-motion'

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
            <img
                src={urlImage + item.picture}
                alt={item.name}
                className="w-16 h-16 rounded-lg object-cover bg-gray-100"
            />
            <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-xs bg-primary">
                {item.quantity}
            </Badge>
        </div>
        <div className="flex-1 min-w-0">
            <h4 className="font-medium text-text_primary text-sm leading-tight line-clamp-2">
                {item.name}
            </h4>
            <p className="text-xs text-text_primary mt-0.5">{item.slug}</p>
            {item?.selectedOptions?.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                    {item?.selectedOptions.map((opt) => (
                        <Badge
                            key={`${opt.optionId}-${opt.valueId}`}
                            variant="secondary"
                            className="text-xs font-normal"
                        >
                            {opt.name}
                            {opt.price > 0 && (
                                <span className="ml-1 text-primary">
                                    +{formatPrice(opt.price)}
                                </span>
                            )}
                        </Badge>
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
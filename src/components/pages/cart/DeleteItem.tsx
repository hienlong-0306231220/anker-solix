import { Trash2Icon, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ICartProduct, IDeleteCart } from "@/interfaces/model/ICart.interface";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { brand } from "@/constants/values.constant";

interface CartItemCardProps {
    item: ICartProduct;
    onRemove: (params: { items: IDeleteCart[] }) => void;
    processing?: boolean;
}

export function DeleteItem({ item, onRemove, processing }: CartItemCardProps) {
    const handleRemove = () => {
        if (processing) return;
        onRemove({ items: [{ cartId: item.id, brand }] });
    };
    return (
        <td className="py-4 pr-4">
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button
                        variant="ghost"
                        size="sm"
                        disabled={processing}
                        aria-label={`Xóa ${item.name} khỏi giỏ hàng`}
                        className="text-text_primary hover:text-destructive hover:bg-destructive/10"
                    >
                        <X className="size-4" />
                    </Button>
                </AlertDialogTrigger>
                <AlertDialogContent className="bg-white">
                    <AlertDialogHeader>
                        <AlertDialogTitle>
                            {" "}
                            <div className="flex items-center gap-2 text-red-700">
                                <Trash2Icon className="size-6" />{" "}
                                <span className="">Xóa sản phẩm?</span>
                            </div>
                        </AlertDialogTitle>
                        <AlertDialogDescription className="text-text_primary">
                            Bạn có chắc chắn muốn xóa "{item.name}" khỏi giỏ hàng không?
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel className="border border-text_primary">Hủy</AlertDialogCancel>
                        <AlertDialogAction className="text-white" onClick={handleRemove}>Xóa</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </td>
    );
}

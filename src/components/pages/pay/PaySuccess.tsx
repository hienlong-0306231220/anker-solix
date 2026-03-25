import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { formatPrice } from "@/lib/common.until";
import { Button } from "@/components/ui/button";
import { IGetOrder } from "@/interfaces/model/IOrder.interface";

interface PaySuccessProps {
  data: IGetOrder;
  open: boolean;
  onOpenChange: (value: boolean) => void;
  onNavigateHome: () => void;
  onNavigateOrder: () => void;
}

export default function PaySuccess({
  data,
  open,
  onOpenChange,
  onNavigateHome,
  onNavigateOrder,
}: PaySuccessProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="text-center sm:text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="w-20 h-20 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center"
          >
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </motion.div>
          <DialogTitle className="text-2xl">
            Đặt hàng thành công!
          </DialogTitle>
          <DialogDescription className="text-base">
            Cảm ơn bạn đã đặt hàng. Chúng tôi sẽ liên hệ với bạn sớm nhất.
          </DialogDescription>
        </DialogHeader>

        <div className="bg-gray-50 rounded-xl p-4 space-y-2 text-center">
          <p className="text-sm text-gray-500">Mã đơn hàng</p>
          <p className="text-2xl font-bold text-[#3a85c9]">
            #{data.orderId}
          </p>
          <Separator className="my-3" />
          <p className="text-sm text-gray-500">Tổng thanh toán</p>
          <p className="text-xl font-bold text-gray-900">
            {formatPrice(data.total)}
          </p>
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button variant="outline" className="flex-1" onClick={onNavigateHome}>
            Về trang chủ
          </Button>
          <Button
            className="flex-1 bg-[#3a85c9] hover:bg-[#3a85c9]/90"
            onClick={onNavigateOrder}
          >
            Xem đơn hàng
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

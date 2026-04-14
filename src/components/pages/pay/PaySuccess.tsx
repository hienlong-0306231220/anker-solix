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
}

export default function PaySuccess({
  data,
  open,
  onOpenChange,
  onNavigateHome,
}: PaySuccessProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100vw-1.25rem)] max-w-[460px] gap-0 overflow-hidden border border-[#d7eaf8] bg-white p-0 shadow-2xl sm:rounded-2xl">
        <DialogHeader className="px-6 pt-7 pb-4 text-center sm:text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-green-100"
          >
            <CheckCircle2 className="h-10 w-10 text-green-600" />
          </motion.div>
          <DialogTitle className="text-[32px] font-black leading-none text-[#05283d]">
            Đặt hàng thành công!
          </DialogTitle>
          <DialogDescription className="mx-auto mt-2 max-w-[320px] text-base leading-relaxed text-[#446175]">
            Cảm ơn bạn đã đặt hàng. Chúng tôi sẽ liên hệ với bạn sớm nhất.
          </DialogDescription>
        </DialogHeader>

        <div className="mx-6 mb-2 rounded-xl border border-[#d7eaf8] bg-[#f8fcff] p-4 text-center">
          <p className="text-sm text-[#7a99ac]">Mã đơn hàng</p>
          <p className="text-[40px] font-black leading-none text-[#00befa]">
            #{data.orderId}
          </p>
          <Separator className="my-3 bg-[#d7eaf8]" />
          <p className="text-sm text-[#7a99ac]">Tổng thanh toán</p>
          <p className="text-2xl font-extrabold text-[#05283d]">
            {formatPrice(data.total)}
          </p>
        </div>

        <DialogFooter className="px-6 pb-6 pt-4">
          <Button
            className="h-11 w-full bg-[#00befa] text-[15px] font-semibold text-white hover:bg-[#00aee6]"
            onClick={onNavigateHome}
          >
            Quay lại trang chủ
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

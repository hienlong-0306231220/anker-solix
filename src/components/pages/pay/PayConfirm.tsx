import { UseFormReturn } from "react-hook-form";

import { formatPrice } from "@/lib/common.until";
import { PayFormValues } from "@/schema";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Separator } from "@/components/ui/separator";

interface PayConfirmProps {
  form: UseFormReturn<PayFormValues>;
  open: boolean;
  onOpenChange: (value: boolean) => void;
  onConfirm: () => void;
  total: number;
}

const PayConfirm = ({ form, open, onOpenChange, onConfirm, total }: PayConfirmProps) => {
  const formValues = form.getValues();
  const paymentMethodLabel =
    formValues.paymentMethod === "bank_qr"
      ? "Thanh toán bằng mã QR"
      : "Thanh toán khi nhận hàng";

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="bg-white">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-xl">
            Xác nhận thanh toán
          </AlertDialogTitle>
          <AlertDialogDescription asChild>
            <div className="space-y-4 pt-2">
              <p className="text-text_primary">
                Vui lòng kiểm tra lại thông tin đơn hàng:
              </p>
              <div className="bg-gray-50 rounded-xl p-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-text_primary">Họ tên:</span>
                  <span className="font-medium text-text_primary">
                    {formValues.fullName}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text_primary">Số điện thoại:</span>
                  <span className="font-medium text-text_primary">
                    {formValues.phone}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text_primary">Địa chỉ:</span>
                  <span className="font-medium text-text_primary text-right max-w-[200px]">
                    {formValues.shippingAddress}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text_primary">Giao hàng:</span>
                  <span className="font-medium text-text_primary">
                    Giao hàng tận nơi
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text_primary">Thanh toán:</span>
                  <span className="font-medium text-text_primary text-right max-w-[200px]">
                    {paymentMethodLabel}
                  </span>
                </div>
                <Separator className="my-2" />
                <div className="flex justify-between text-base">
                  <span className="font-semibold text-text_primary">
                    Tổng cộng:
                  </span>
                  <span className="font-bold text-primary">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>
            </div>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="gap-2 sm:gap-0">
          <AlertDialogCancel>
            Hủy
          </AlertDialogCancel>
          <AlertDialogAction
            className="bg-primary text-white hover:bg-primary/90"
            onClick={onConfirm}
          >
            Xác nhận đặt hàng
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default PayConfirm;

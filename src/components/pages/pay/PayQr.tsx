import { useState, useCallback } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { motion } from "framer-motion";
import { QrCode, Copy, Check, Banknote } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { formatPrice } from "@/lib/common.until";
import { IQrPaymentData } from "@/interfaces/model/IOrder.interface";

const ACCOUNT_NAME = "LE VU VINH KHANG";
const ACCOUNT_NUMBER = "0947531808";

interface PayQrProps {
  data: IQrPaymentData;
  total: number;
  orderId: number;
  open: boolean;
  onOpenChange: (value: boolean) => void;
  onConfirmTransferred: () => void;
}

export default function PayQr({
  data,
  total,
  orderId,
  open,
  onOpenChange,
}: PayQrProps) {
  const [copied, setCopied] = useState<string | null>(null);
  const displayOrderCode = data.orderCode || String(orderId);

  const handleDialogOpenChange = useCallback(
    (nextOpen: boolean) => {
      onOpenChange(nextOpen);
    },
    [onOpenChange]
  );

  const handleCopy = useCallback((text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(null), 2000);
  }, []);

  return (
    <Dialog open={open} onOpenChange={handleDialogOpenChange}>
      <DialogContent className="w-[calc(100vw-1.25rem)] max-w-[460px] gap-0 border-0 bg-white p-0 shadow-2xl sm:w-[calc(100vw-1rem)] sm:max-w-[600px]">

        {/* Header */}
        <DialogHeader className="px-5 pt-5 pb-4 text-center">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", duration: 0.6 }}
            className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#00befa]/10"
          >
            <QrCode className="h-5 w-5 text-[#00befa]" />
          </motion.div>
          <DialogTitle className="text-base font-bold text-[#05283d] sm:text-[17px]">
            Thanh toán chuyển khoản
          </DialogTitle>
          <DialogDescription className="mt-0.5 text-[12px] text-[#7a99ac]">
            Quét mã QR để thanh toán đơn hàng{" "}
            <span className="font-semibold text-[#00befa]">#{displayOrderCode}</span>
          </DialogDescription>
        </DialogHeader>

        <Separator className="bg-[#edf4f8]" />

        {/* QR Code */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.3, ease: "easeOut" }}
          className="flex justify-center bg-[#fafcff] px-5 py-4"
        >
          <div className="relative">
            <div className="rounded-2xl border border-[#daeaf5] bg-white p-2.5 shadow-[0_8px_30px_rgba(0,190,250,0.12)]">
              <img
                src={data.qr_url}
                alt="QR Code thanh toán"
                className="mx-auto h-auto w-full max-w-[220px] rounded-xl object-contain sm:max-w-[280px]"
                loading="eager"
              />
            </div>
          </div>
        </motion.div>

        <Separator className="bg-[#edf4f8]" />

        {/* Account Info */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.3 }}
          className="px-5 py-4 space-y-3"
        >
          {/* Bank name */}
          {data.bankName && (
            <p className="text-center text-[11px] font-semibold uppercase tracking-widest text-[#7a99ac]">
              {data.bankName}
            </p>
          )}

          {/* Name + Number */}
          <div className="rounded-xl bg-[#f4faff] border border-[#daeaf5] px-4 py-3 text-center">
            <p className="text-[13px] font-semibold text-[#446175] mb-0.5">Chủ tài khoản</p>
            <p className="text-[15px] font-extrabold uppercase tracking-wide text-[#05283d]">
              {ACCOUNT_NAME}
            </p>

            <Separator className="my-2.5 bg-[#daeaf5]" />

            <p className="text-[12px] font-semibold text-[#446175] mb-1">Số tài khoản</p>
            <div className="flex items-center justify-center gap-2">
              <span className="text-[18px] font-black tracking-[0.12em] text-[#00befa]">
                {ACCOUNT_NUMBER}
              </span>
              <button
                type="button"
                onClick={() => handleCopy(ACCOUNT_NUMBER, "account")}
                className="flex items-center gap-1 rounded-md bg-[#00befa]/10 px-2 py-1 text-[11px] font-semibold text-[#00befa] transition-all hover:bg-[#00befa]/20 active:scale-95"
                title="Sao chép số tài khoản"
              >
                {copied === "account" ? (
                  <><Check className="h-3.5 w-3.5" /> Đã sao chép</>
                ) : (
                  <><Copy className="h-3.5 w-3.5" /> Sao chép</>
                )}
              </button>
            </div>
          </div>

          {/* Transfer Description */}
          {data.description && (
            <div className="flex items-center justify-between gap-3 rounded-xl border border-[#daeaf5] bg-[#f4faff] px-4 py-2.5">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7a99ac]">
                  Nội dung chuyển khoản
                </p>
                <p className="mt-0.5 truncate text-[13px] font-bold text-[#05283d]">
                  {data.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(data.description!, "desc")}
                className="shrink-0 rounded-lg p-1.5 transition-all hover:bg-[#00befa]/10 active:scale-90"
                title="Sao chép nội dung CK"
              >
                {copied === "desc" ? (
                  <Check className="h-4 w-4 text-green-600" />
                ) : (
                  <Copy className="h-4 w-4 text-[#446175]" />
                )}
              </button>
            </div>
          )}
        </motion.div>

        <Separator className="bg-[#edf4f8]" />

        {/* Amount Footer */}
        <div className="flex items-center justify-between px-5 py-3.5">
          <div className="flex items-center gap-2 text-[#446175]">
            <Banknote className="h-4 w-4" />
            <span className="text-[13px] font-semibold uppercase tracking-wide">Số tiền thanh toán</span>
          </div>
          <span className="text-[18px] font-black text-[#00befa]">
            {formatPrice(data.amount ?? total)}
          </span>
        </div>

      </DialogContent>
    </Dialog>
  );
}

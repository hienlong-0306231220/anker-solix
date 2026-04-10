import { useRef, useState } from "react";
import { UseFormReturn } from "react-hook-form";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/common.until";

import { ArrowLeft, CircleDollarSign, QrCode, ShoppingBag, Truck } from "lucide-react";

import { PayFormValues } from "@/schema";
import { IGetOrder } from "@/interfaces/model/IOrder.interface";
import { Separator } from "@/components/ui/separator";
import OrderItem from "@/components/pages/pay/OrderItem";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface PayFormProps {
  form: UseFormReturn<PayFormValues>;
  data: IGetOrder;
  onSubmit: (values: PayFormValues) => void;
  onBack: () => void;
  isSubmitting: boolean;
  children?: React.ReactNode;
}

type OrderSummaryVariant = "mobile" | "desktop";

function OrderItemsList({
  items,
  className,
}: {
  items: IGetOrder["items"];
  className?: string;
}) {
  return (
    <div className={cn("divide-y", className)}>
      {items.map((item, index) => (
        <OrderItem
          key={`${item.productId}-${index}`}
          item={item}
          index={index}
        />
      ))}
    </div>
  );
}

function OrderSummaryTotals({
  total,
  variant,
}: {
  total: number;
  variant: OrderSummaryVariant;
}) {
  if (variant === "desktop") {
    return (
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-text_primary">Tạm tính</span>
          <span className="font-medium">{formatPrice(total)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-text_primary">Phí vận chuyển</span>
          <span className="font-medium">Liên hệ</span>
        </div>
        <Separator />
        <div className="flex items-center justify-between">
          <span className="text-lg font-black uppercase tracking-tight">Tổng cộng</span>
          <span className="text-2xl font-black text-[#05283d]">
            {formatPrice(total)}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-text_primary">Tạm tính</span>
        <span>{formatPrice(total)}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-text_primary">Phí vận chuyển</span>
        <span>Liên hệ</span>
      </div>
      <Separator className="my-2" />
      <div className="flex justify-between text-lg font-semibold">
        <span>Tổng cộng</span>
        <span className="text-primary">{formatPrice(total)}</span>
      </div>
    </div>
  );
}

const PayForm = ({ form, data, onSubmit, onBack, isSubmitting, children }: PayFormProps) => {

  const firstInputRef = useRef<HTMLInputElement | null>(null);
  const [mobileOrderExpanded, setMobileOrderExpanded] = useState<string>("");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = form;
  const selectedPaymentMethod = watch("paymentMethod");

  const handleSubmitClick = handleSubmit(onSubmit);

  return (
    <>
      <div className="flex flex-col lg:flex-row w-full min-h-screen relative">
        <div className="pointer-events-none absolute bottom-0 left-[55%] top-0 hidden w-px bg-[#d8e7f3] lg:block" />

        {/* Left Column - Form */}
        <div className="w-full lg:w-[55%] bg-white lg:bg-transparent flex lg:justify-end">
          <div className="w-full max-w-3xl px-4 lg:pr-12 lg:pl-10 py-6 md:py-10">
            {children}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 mt-6 lg:mt-0">
              {/* Contact Information */}
              <Card className="rounded-none border-[#d8e7f3] bg-[#f9fdff] shadow-none">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg font-extrabold uppercase tracking-tight flex items-center gap-2 text-[#05283d]">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-sm font-bold text-white">1</span>
                    </div>
                    Thông tin liên hệ
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#3e5564]">
                      Họ và tên <span className="text-red-500">*</span>
                    </label>
                    <Input
                      placeholder="Nguyễn Văn A"
                      {...register("fullName")}
                      ref={(el) => {
                        register("fullName").ref(el);
                        firstInputRef.current = el;
                      }}
                      aria-invalid={!!errors.fullName}
                    />
                    {errors.fullName?.message && (
                      <p className="text-sm text-red-600">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-[#3e5564]">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <Input
                        type="email"
                        placeholder="email@example.com"
                        {...register("email")}
                        aria-invalid={!!errors.email}
                      />
                      {errors.email?.message && (
                        <p className="text-sm text-red-600">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-[#3e5564]">
                        Số điện thoại <span className="text-red-500">*</span>
                      </label>
                      <Input
                        placeholder="0912 345 678"
                        {...register("phone")}
                        aria-invalid={!!errors.phone}
                      />
                      {errors.phone?.message && (
                        <p className="text-sm text-red-600">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Shipping Address */}
              <Card className="rounded-none border-[#d8e7f3] bg-[#f9fdff] shadow-none">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg font-extrabold uppercase tracking-tight flex items-center gap-2 text-[#05283d]">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-sm font-bold text-white">2</span>
                    </div>
                    Địa chỉ giao hàng
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#3e5564]">
                      Địa chỉ <span className="text-red-500">*</span>
                    </label>
                    <Textarea
                      placeholder="Số nhà, tên đường, phường/xã, quận/huyện, tỉnh/thành phố"
                      className="min-h-[100px] resize-none"
                      {...register("shippingAddress")}
                      aria-invalid={!!errors.shippingAddress}
                    />
                    {errors.shippingAddress?.message && (
                      <p className="text-sm text-red-600">
                        {errors.shippingAddress.message}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Delivery Method */}
              <Card className="rounded-none border-[#d8e7f3] bg-[#f9fdff] shadow-none">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg font-extrabold uppercase tracking-tight flex items-center gap-2 text-[#05283d]">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-sm font-bold text-white">3</span>
                    </div>
                    Giao hàng
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#3e5564]">
                      Phương thức giao hàng
                    </label>

                    <div className="flex items-center gap-3 p-4 rounded-xl border bg-[#00befa]/5 border-[#00befa]">
                      <div className="w-10 h-10 rounded-lg bg-[#00befa] text-white flex items-center justify-center">
                        <Truck className="w-5 h-5" />
                      </div>

                      <div className="flex-1">
                        <p className="font-medium text-text_primary">
                          Giao hàng tận nơi
                        </p>
                        <p className="text-sm text-text_primary">
                          Nhận hàng tại địa chỉ bạn cung cấp
                        </p>
                      </div>

                      <span className="font-semibold text-green-600">
                        Liên hệ
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card className="rounded-none border-[#d8e7f3] bg-[#f9fdff] shadow-none">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg font-extrabold uppercase tracking-tight flex items-center gap-2 text-[#05283d]">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-sm font-bold text-white">4</span>
                    </div>
                    Phương thức thanh toán
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-3">
                  <label
                    className={cn(
                      "flex items-center gap-3 rounded-md border px-4 py-3 cursor-pointer transition-colors",
                      selectedPaymentMethod === "cod"
                        ? "border-primary bg-primary/5"
                        : "border-[#c4d9e8] bg-white hover:border-primary/50"
                    )}
                  >
                    <input
                      type="radio"
                      value="cod"
                      className="h-4 w-4 appearance-none rounded-full border border-primary checked:border-[5px] checked:border-primary transition-all cursor-pointer"
                      {...register("paymentMethod")}
                    />
                    <CircleDollarSign className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-semibold text-[#05283d]">Thanh toán khi nhận hàng</p>
                      <p className="text-sm text-[#4d6b7d]">Thanh toán trực tiếp khi nhận đơn</p>
                    </div>
                  </label>

                  <label
                    className={cn(
                      "flex items-center gap-3 rounded-md border px-4 py-3 cursor-pointer transition-colors",
                      selectedPaymentMethod === "bank_qr"
                        ? "border-primary bg-primary/5"
                        : "border-[#c4d9e8] bg-white hover:border-primary/50"
                    )}
                  >
                    <input
                      type="radio"
                      value="bank_qr"
                      className="h-4 w-4 appearance-none rounded-full border border-primary checked:border-[5px] checked:border-primary transition-all cursor-pointer"
                      {...register("paymentMethod")}
                    />
                    <QrCode className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-semibold text-[#05283d]">Thanh toán bằng mã QR</p>
                      <p className="text-sm text-[#4d6b7d]">Quét mã QR, Thanh toán online tiện lợi</p>
                    </div>
                  </label>

                  {typeof errors.paymentMethod?.message === "string" && (
                    <p className="text-sm text-red-600">{errors.paymentMethod.message}</p>
                  )}
                </CardContent>
              </Card>

              {/* Note */}
              <Card className="rounded-none border-[#d8e7f3] bg-[#f9fdff] shadow-none">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg font-extrabold uppercase tracking-tight flex items-center gap-2 text-[#05283d]">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-sm font-bold text-white">5</span>
                    </div>
                    Ghi chú
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#3e5564]">
                      Ghi chú đơn hàng (tùy chọn)
                    </label>
                    <Textarea
                      placeholder="Ghi chú về đơn hàng..."
                      className="min-h-[80px] resize-none"
                      {...register("note")}
                      aria-invalid={!!errors.note}
                    />
                    {errors.note?.message && (
                      <p className="text-sm text-red-600">
                        {errors.note.message}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* CTA Buttons - Desktop */}
              <div className="hidden lg:flex gap-4">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={onBack}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Quay lại
                </Button>

                <Button
                  type="submit"
                  className="flex-1 bg-[#00befa] text-white hover:bg-[#00befa]/90 uppercase tracking-wide"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Đang xử lý...
                    </div>
                  ) : (
                    "ĐẶT HÀNG"
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Column - Order Summary */}
        <div className="w-full lg:w-[45%] bg-[#f9fdff] border-t lg:border-t-0 border-[#d8e7f3]">
          <div className="lg:sticky lg:top-[126px] lg:h-[calc(100vh-126px)] lg:overflow-y-auto px-4 lg:pl-12 lg:pr-10 py-6 md:py-10 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
            <div className="w-full max-w-xl">
              <div className="lg:hidden mb-6">
                <Accordion
                  type="single"
                  collapsible
                  value={mobileOrderExpanded}
                  onValueChange={setMobileOrderExpanded}
                >
                  <AccordionItem value="order" className="border border-[#d8e7f3] rounded-none bg-[#f9fdff]">
                    <AccordionTrigger className="px-4 hover:no-underline">
                      <div className="flex items-center justify-between w-full pr-2">
                        <div className="flex items-center gap-2">
                          <ShoppingBag className="w-5 h-5 text-primary" />
                          <span className="font-semibold text-text_primary">
                            Đơn hàng ({data.items.length} sản phẩm)
                          </span>
                        </div>
                        <span className="font-bold text-primary">
                          {formatPrice(data.total)}
                        </span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-4">
                      <OrderItemsList items={data.items} />
                      <Separator className="my-4" />
                      <OrderSummaryTotals total={data.total} variant="mobile" />
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>

              {/* Desktop Sticky Card */}
              <div className="hidden lg:block">
                <Card className="rounded-none border-none bg-transparent shadow-none">
                  <CardHeader className="pb-4 px-0">
                    <CardTitle className="text-lg font-extrabold uppercase tracking-tight flex items-center gap-2 text-[#05283d]">
                      <ShoppingBag className="w-5 h-5 text-primary" />
                      Đơn hàng ({data.items.length} sản phẩm)
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="px-0">
                    <ScrollArea
                      className={cn(data.items.length > 4 ? "h-[320px]" : "")}
                    >
                      <OrderItemsList items={data.items} className="pr-4" />
                    </ScrollArea>

                    <Separator className="my-4" />

                    <OrderSummaryTotals total={data.total} variant="desktop" />

                  </CardContent>
                </Card>
              </div>

              {/* Mobile CTA */}
              <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-white border-t shadow-lg z-50">
                <div className="flex gap-3 max-w-lg mx-auto">
                  <Button
                    variant="outline"
                    size="lg"
                    className="flex-shrink-0"
                    onClick={onBack}
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </Button>
                  <Button
                    size="lg"
                    className="flex-1 bg-primary text-white hover:bg-primary/90"
                    onClick={handleSubmitClick}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Đang xử lý...
                      </div>
                    ) : (
                      <>
                        Thanh toán
                        <span className="ml-2 font-bold">
                          {formatPrice(data.total)}
                        </span>
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PayForm;

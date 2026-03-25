import { useRef, useState } from "react";
import { UseFormReturn } from "react-hook-form";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/common.until";

import { ArrowLeft, ShoppingBag, Truck } from "lucide-react";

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
}

const PayForm = ({ form, data, onSubmit, onBack, isSubmitting }: PayFormProps) => {
  const firstInputRef = useRef<HTMLInputElement | null>(null);
  const [mobileOrderExpanded, setMobileOrderExpanded] = useState<string>("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = form;

  const handleSubmitClick = handleSubmit(onSubmit);

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Left Column - Form */}
        <div className="lg:col-span-7 space-y-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Contact Information */}
            <Card className="rounded-2xl shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                    <span className="text-sm font-bold text-white">1</span>
                  </div>
                  Thông tin liên hệ
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-text_primary">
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
                    <label className="text-sm font-medium text-text_primary">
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
                    <label className="text-sm font-medium text-text_primary">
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
            <Card className="rounded-2xl shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                    <span className="text-sm font-bold text-white">2</span>
                  </div>
                  Địa chỉ giao hàng
                </CardTitle>
              </CardHeader>

              <CardContent>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-text_primary">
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
            <Card className="rounded-2xl shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                    <span className="text-sm font-bold text-white">3</span>
                  </div>
                  Giao hàng
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-text_primary">
                    Phương thức giao hàng
                  </label>

                  <div className="flex items-center gap-3 p-4 rounded-xl border bg-[#3a85c9]/5 border-[#3a85c9]">
                    <div className="w-10 h-10 rounded-lg bg-[#3a85c9] text-white flex items-center justify-center">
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

            {/* Note */}
            <Card className="rounded-2xl shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                    <span className="text-sm font-bold text-white">4</span>
                  </div>
                  Ghi chú
                </CardTitle>
              </CardHeader>

              <CardContent>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-text_primary">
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
                Quay lại giỏ hàng
              </Button>

              <Button
                type="submit"
                className="flex-1 bg-primary text-white hover:bg-primary/90"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Đang xử lý...
                  </div>
                ) : (
                  "Hoàn thành thanh toán"
                )}
              </Button>
            </div>
          </form>
        </div>

        {/* Right Column - Order Summary */}
        <div className="lg:col-span-5">
          <div className="lg:hidden mb-6">
            <Accordion
              type="single"
              collapsible
              value={mobileOrderExpanded}
              onValueChange={setMobileOrderExpanded}
            >
              <AccordionItem value="order" className="border rounded-2xl">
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
                  <div className="divide-y">
                    {data.items.map((item, index) => (
                      <OrderItem
                        key={item.productId}
                        item={item}
                        index={index}
                      />
                    ))}
                  </div>
                  <Separator className="my-4" />
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-text_primary">Tạm tính</span>
                      <span>{formatPrice(data.total)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-text_primary">Phí vận chuyển</span>
                      <span>Liên hệ</span>
                    </div>
                    <Separator className="my-2" />
                    <div className="flex justify-between font-semibold text-lg">
                      <span>Tổng cộng</span>
                      <span className="text-primary">
                        {formatPrice(data.total)}
                      </span>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* Desktop Sticky Card */}
          <div className="hidden lg:block sticky top-6">
            <Card className="rounded-2xl shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-primary" />
                  Đơn hàng ({data.items.length} sản phẩm)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea
                  className={cn(data.items.length > 4 ? "h-[320px]" : "")}
                >
                  <div className="divide-y pr-4">
                    {data.items.map((item, index) => (
                      <OrderItem
                        key={item.productId}
                        item={item}
                        index={index}
                      />
                    ))}
                  </div>
                </ScrollArea>

                <Separator className="my-4" />

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-text_primary">Tạm tính</span>
                    <span className="font-medium">
                      {formatPrice(data.total)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text_primary">Phí vận chuyển</span>
                    <span className="font-medium">Liên hệ</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold">Tổng cộng</span>
                    <span className="text-xl font-bold text-primary">
                      {formatPrice(data.total)}
                    </span>
                  </div>
                </div>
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
    </>
  );
};

export default PayForm;

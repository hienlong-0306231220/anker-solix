import { useEffect, useCallback, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Package } from "lucide-react";

import PayConfirm from "@/components/pages/pay/PayConfirm";
import PayQr from "@/components/pages/pay/PayQr";
import PayForm from "@/components/pages/pay/PayForm";
import PaySkeleton from "@/components/pages/pay/PaySkeleton";
import PaySuccess from "@/components/pages/pay/PaySuccess";
import NotFound from "@/components/common/NotFound";
import { Badge } from "@/components/ui/badge";
import { brand } from "@/constants/values.constant";
import { useCheckoutOrder, useGetOrder } from "@/features/order.feature";
import { getValidData } from "@/lib/common.until";
import { ICheckoutRequest, IGetOrder, IQrPaymentData } from "@/interfaces/model/IOrder.interface";
import { PayFormValues, paySchema } from "@/schema";
import { buildSeo } from "@/lib/seo";
import SeoMeta from "@/components/common/SeoMeta";

export default function PayPage() {
  const title =
    "Smart Connection - Thanh toán";
  const description =
    "SMC (Smart Connection) cung cấp giải pháp Smart Home & IoT chính hãng, tư vấn triển khai trọn gói, bảo hành rõ ràng và giá trị bền vững cho gia đình, doanh nghiệp.";
  const siteUrl = "https://smartconnection.com.vn";
  const canonical = `${siteUrl}/`;
  const ogImage = `${siteUrl}/images/logo.png`;
  const geoPosition = "10.7746;106.7030";
  const seo = buildSeo({
    defaults: {
      title,
      description,
      canonical,
      keywords:
        "Smart Connection, SMC, Smart Home, IoT, nhà thông minh, thiết bị thông minh, giải pháp nhà thông minh",
      image: ogImage,
    },
    siteName: "Smart Connection",
    extraMeta: [
      { name: "geo.region", content: "VN-SG" },
      { name: "geo.placename", content: "Quận 1, TP. Hồ Chí Minh" },
      { name: "geo.position", content: geoPosition },
      { name: "ICBM", content: geoPosition },
    ],
  });

  const navigate = useNavigate();
  const { id = "" } = useParams<{ id: string }>();
  const orderId = Number(id);

  const {
    data: orderResponse,
    isLoading,
    isError,
  } = useGetOrder(id);
  const orderData = useMemo<IGetOrder | null>(
    () => getValidData(orderResponse),
    [orderResponse],
  );

  const { mutate: checkoutOrder, isPending: isCheckingOut } = useCheckoutOrder(orderId);

  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [qrData, setQrData] = useState<IQrPaymentData | null>(null);
  const payloadRef = useRef<ICheckoutRequest | null>(null);

  const form = useForm<PayFormValues>({
    resolver: zodResolver(paySchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      shippingAddress: "",
      deliveryMethod: "delivery",
      paymentMethod: "cod",
      brand,
      note: "",
    },
  });

  const handleBackToCart = useCallback(() => {
    navigate(-1);
  }, [navigate]);

  const handleSubmitForm = useCallback(
    (values: PayFormValues) => {
      const {
        fullName,
        email,
        phone,
        shippingAddress,
        deliveryMethod,
        note,
      } = values;

      payloadRef.current = {
        orderId: orderData!.orderId,
        amount: orderData!.total,
        fullName,
        email,
        phone,
        shippingAddress,
        deliveryMethod,
        note,
        brand,
        paymentMethod: values.paymentMethod === "bank_qr" ? "Qr" : "cod",
      };
      setShowConfirm(true);
    },
    [orderData]
  );

  const handleConfirmOpenChange = useCallback((open: boolean) => {
    setShowConfirm(open);
    if (!open) {
      payloadRef.current = null;
    }
  }, []);

  const handleConfirmOrder = useCallback(() => {
    if (!payloadRef.current) return;
    const isQrPayment = payloadRef.current.paymentMethod === "Qr";

    checkoutOrder(payloadRef.current, {
      onSuccess: (response) => {
        setShowConfirm(false);

        if (isQrPayment) {
          if (response.qr_url) {
            const backendOrderCode =
              response.data?.order_code ??
              response.data?.orderCode ??
              response.order_code ??
              response.orderCode ??
              (response.data?.code != null ? String(response.data.code) : undefined) ??
              (response.code != null ? String(response.code) : undefined);

            setQrData({
              qr_url: response.qr_url,
              orderCode: backendOrderCode,
              order_status: response.order_status,
              expired_at: response.expired_at,
            });
            setShowQrModal(true);
          } else {
            setShowSuccess(true);
          }
        } else {
          setShowSuccess(true);
        }
      },
      onSettled: () => {
        payloadRef.current = null;
      },
    });
  }, [checkoutOrder]);

  const handleQrTransferred = useCallback(() => {
    setShowQrModal(false);
    setQrData(null);
    setShowSuccess(true);
  }, []);

  const handleSuccessClose = useCallback(
    (to?: "home" | "order") => {
      setShowSuccess(false);
      if (!orderData?.orderId) return;
      if (to === "home") {
        navigate("/");
      } else if (to === "order") {
        navigate(`/gio-hang`);
      }
    },
    [navigate, orderData?.orderId]
  );

  useEffect(() => {
    const layout = document.querySelector(".overflow-y-hidden");
    const hasClass = layout?.classList.contains("overflow-y-hidden");
    if (layout && hasClass) {
      layout.classList.remove("overflow-y-hidden");
      return () => layout.classList.add("overflow-y-hidden");
    }
  }, []);

  if (isLoading) return <PaySkeleton />;

  if (isError || !orderData) {
    return (
      <NotFound
        code={orderResponse?.error_code ?? 404}
        message={orderResponse?.message || "Không tìm thấy đơn hàng"}
      />
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen relative w-full bg-white lg:bg-transparent lg:pt-4 desktop:pt-[10px] xl:pt-[51px]"
    >
      <SeoMeta {...seo} />

      {/* Background Split for Desktop */}
      <div className="hidden lg:flex fixed inset-0 pointer-events-none z-[-1]">
        <div className="w-[55%] bg-white" />
        <div className="w-[45%] bg-[#f5f5f5] border-l border-[#d8e7f3]" />
      </div>

      <PayForm
        form={form}
        data={orderData}
        onSubmit={handleSubmitForm}
        onBack={handleBackToCart}
        isSubmitting={isCheckingOut}
      >
        <div className="mb-6 lg:mb-8 pb-4 lg:pb-6 border-b border-[#d7eaf8]">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold uppercase tracking-tight text-[#05283d]">
                Thanh toán
              </h1>
              <p className="text-[#446175] mt-1 text-sm md:text-base">
                Vui lòng kiểm tra đơn hàng và điền thông tin giao hàng
              </p>
            </div>
          </div>
        </div>
      </PayForm>

      <div className="h-24 lg:hidden bg-white" />

      <PayConfirm
        form={form}
        open={showConfirm}
        onOpenChange={handleConfirmOpenChange}
        onConfirm={handleConfirmOrder}
        total={orderData.total}
      />

      {qrData && (
        <PayQr
          data={qrData}
          total={orderData.total}
          orderId={orderData.orderId}
          open={showQrModal}
          onOpenChange={setShowQrModal}
          onConfirmTransferred={handleQrTransferred}
        />
      )}

      <PaySuccess
        data={orderData}
        open={showSuccess}
        onOpenChange={setShowSuccess}
        onNavigateHome={() => handleSuccessClose("home")}
        onNavigateOrder={() => handleSuccessClose("order")}
      />
    </motion.div>
  );
}

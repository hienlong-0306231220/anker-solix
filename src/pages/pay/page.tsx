import { useCallback, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Package } from "lucide-react";

import PayConfirm from "@/components/pages/pay/PayConfirm";
import PayForm from "@/components/pages/pay/PayForm";
import PaySkeleton from "@/components/pages/pay/PaySkeleton";
import PaySuccess from "@/components/pages/pay/PaySuccess";
import NotFound from "@/components/common/NotFound";
import { Badge } from "@/components/ui/badge";
import { brand } from "@/constants/values.constant";
import { useCheckoutOrder, useGetOrder } from "@/features/order.feature";
import { getValidData } from "@/lib/common.until";
import { ICheckoutRequest, IGetOrder } from "@/interfaces/model/IOrder.interface";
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
  const payloadRef = useRef<ICheckoutRequest | null>(null);

  const form = useForm<PayFormValues>({
    resolver: zodResolver(paySchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      shippingAddress: "",
      deliveryMethod: "delivery",
      brand,
      note: "",
    },
  });

  const handleBackToCart = useCallback(() => {
    navigate("/gio-hang");
  }, [navigate]);

  const handleSubmitForm = useCallback(
    (values: PayFormValues) => {
      payloadRef.current = {
        ...values,
        brand,
      };
      setShowConfirm(true);
    },
    []
  );

  const handleConfirmOpenChange = useCallback((open: boolean) => {
    setShowConfirm(open);
    if (!open) {
      payloadRef.current = null;
    }
  }, []);

  const handleConfirmOrder = useCallback(() => {
    if (!payloadRef.current) return;
    checkoutOrder(payloadRef.current, {
      onSuccess: () => {
        setShowConfirm(false);
        setShowSuccess(true);
      },
      onSettled: () => {
        payloadRef.current = null;
      },
    });
  }, [checkoutOrder]);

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
      className="min-h-screen bg-gray-50/50 py-6 md:py-10 px-4"
    >
      <div className="max-w-7xl mx-auto md:my-5">
        <SeoMeta {...seo} />
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Thanh toán</h1>
              <p className="text-gray-500 mt-1">
                Vui lòng kiểm tra đơn hàng và điền thông tin giao hàng
              </p>
            </div>
            <Badge
              variant="outline"
              className="self-start sm:self-auto px-3 py-1.5 text-sm font-medium border-[#3a85c9]/30 text-[#3a85c9] bg-[#3a85c9]/5"
            >
              <Package className="w-4 h-4 mr-1.5" />
              Đơn hàng #{orderData.orderId}
            </Badge>
          </div>
        </div>

        <PayForm
          form={form}
          data={orderData}
          onSubmit={handleSubmitForm}
          onBack={handleBackToCart}
          isSubmitting={isCheckingOut}
        />

        <div className="h-24 lg:hidden" />
      </div>

      <PayConfirm
        form={form}
        open={showConfirm}
        onOpenChange={handleConfirmOpenChange}
        onConfirm={handleConfirmOrder}
        total={orderData.total}
      />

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

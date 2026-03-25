import { ShoppingCart, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/useCart.store";
import { Checkbox } from "@/components/ui/checkbox";
import { CartItemRow } from "@/components/pages/cart/CartItemRow";
import { CartItemCard } from "@/components/pages/cart/CartItemCard";
import { CartSummary } from "@/components/pages/cart/CartSummary";
import { useRemoveCart } from "@/features/cart.feature";
import { ICreateOrderRequest } from "@/interfaces/model/IOrder.interface";
import { brand } from "@/constants/values.constant";
import { useCreateOrder } from "@/features/order.feature";
import { useNavigate } from "react-router-dom";
import { buildSeo } from "@/lib/seo";
import SeoMeta from "@/components/common/SeoMeta";

export default function CartPage() {
  const title =
    "Smart Connection - Giỏ hàng";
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


  const cart = useCartStore((state) => state.cart);
  const selectedIds = useCartStore((state) => state.selectedIds);
  const toggleSelect = useCartStore((state) => state.toggleSelect);
  const selectAll = useCartStore((state) => state.selectAll);
  const deselectAll = useCartStore((state) => state.deselectAll);
  const getSelectedTotal = useCartStore((state) => state.getSelectedTotal);
  const getSelectedItems = useCartStore((state) => state.getSelectedItems);
  const { mutate: removeCart } = useRemoveCart();
  const { mutate: createOrder, isPending: creatingOrder } = useCreateOrder();
  const navigate = useNavigate();

  const isEmpty = cart.items.length === 0;
  const selectedCount = selectedIds.length;
  const allSelected = cart.items.length > 0 && selectedCount === cart.items.length;
  const selectedTotal = getSelectedTotal();
  const selectedItems = getSelectedItems();

  const handleRemoveItem = (id: number) => {
    removeCart({ items: [{ cartId: id, brand }] });
  };

  const handleCheckout = () => {
    if (creatingOrder || selectedItems.length === 0) return;

    const payload: ICreateOrderRequest = {
      brand,
      items: selectedItems.map((item) => ({
        cartId: item.id,
        productId: item.productId,
        quantity: item.quantity,
        selectedOptions: item.selectedOptions ?? [],
      })),
    };

    createOrder(payload);
  };

  const handleToggleAll = () => {
    if (allSelected) {
      deselectAll();
    } else {
      selectAll();
    }
  };

  const handleContinueShopping = () => {
    navigate("/");
  };

  if (isEmpty) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col items-center justify-center gap-6 py-16">
          <div className="flex size-24 items-center justify-center rounded-full bg-muted">
            <ShoppingCart className="size-12 text-text_primary" />
          </div>
          <div className="text-center">
            <h2 className="text-xl font-semibold text-text_primary mb-2">
              Giỏ hàng trống
            </h2>
            <p className="text-text_primary">
              Bạn chưa có sản phẩm nào trong giỏ hàng
            </p>
          </div>
          <Button
            onClick={handleContinueShopping}
            className="bg-[#3a85c9] hover:bg-[#2d6ba3] text-white"
          >
            <ArrowLeft className="size-4" />
            Tiếp tục mua sắm
          </Button>
        </div>
      </div>

    );
  }

  return (
    <div className="container mx-auto px-4 py-8 md:my-10">
      <SeoMeta {...seo} />
      <h1 className="text-2xl font-bold text-text_primary mb-8">Giỏ hàng</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 lg:w-[70%]">
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="pb-4 pr-2 font-medium text-text_primary w-10">
                    <Checkbox
                      checked={allSelected}
                      onCheckedChange={handleToggleAll}
                      aria-label="Chá»n táº¥t cáº£ sáº£n pháº©m"
                      className="data-[state=checked]:bg-primary data-[state=checked]:text-white data-[state=checked]:border-primary"
                    />
                  </th>
                  <th className="pb-4 pr-2 font-medium text-text_primary w-10">
                    <span className="sr-only">XÃ³a</span>
                  </th>
                  <th className="pb-4 pr-4 font-medium text-text_primary w-20">
                    <span className="sr-only"></span>
                  </th>
                  <th className="pb-4 pr-4 font-medium text-text_primary">
                    Sản phẩm
                  </th>
                  <th className="pb-4 pr-4 font-medium text-text_primary text-right w-28">
                    Giá
                  </th>
                  <th className="pb-4 pr-4 font-medium text-text_primary text-center w-32">
                    Số lượng
                  </th>
                  <th className="pb-4 font-medium text-text_primary text-right w-28">
                    Tổng
                  </th>
                </tr>
              </thead>
              <tbody>
                {cart.items.map((item) => (
                  <CartItemRow
                    key={item.id}
                    item={item}
                    isSelected={selectedIds.includes(item.id)}
                    onToggleSelect={toggleSelect}
                  />
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-4 lg:hidden">
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <Checkbox
                checked={allSelected}
                onCheckedChange={handleToggleAll}
                aria-label="Chọn tất cả sản phẩm"
                className="data-[state=checked]:bg-primary data-[state=checked]:text-white data-[state=checked]:border-primary"
              />
              <span className="text-sm font-medium text-foreground">
                Chọn tất cả ({cart.items.length} sản phẩm)
              </span>
            </div>
            {cart.items.map((item) => (
              <CartItemCard
                key={item.id}
                item={item}
                isSelected={selectedIds.includes(item.id)}
                onToggleSelect={toggleSelect}
              />
            ))}
          </div>
        </div>

        <div className="w-full lg:w-[30%]">
          <CartSummary
            onCheckout={handleCheckout}
            selectedCount={selectedCount}
            selectedTotal={selectedTotal}
            selectedItems={selectedItems}
            onRemoveItem={handleRemoveItem}
            isProcessing={creatingOrder}
          />
        </div>
      </div>
    </div>
  );
}

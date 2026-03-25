import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import {
  createOrder,
  getOrder,
  checkoutOrder,
} from "@/services/order.service";
import {
  ICheckoutRequest,
  ICreateOrderRequest,
} from "@/interfaces/model/IOrder.interface";
import { getValidData } from "@/lib/common.until";
import { toast } from "sonner";

export const orderKeys = {
  all: ["order"] as const,
  lists: () => [...orderKeys.all, "list"] as const,
  list: (id: string) => [...orderKeys.lists(), id] as const,
  details: () => [...orderKeys.all, "detail"] as const,
  detail: (id: string) => [...orderKeys.details(), id] as const,
};

/**
 * Tạo đơn hàng mới từ giỏ hàng
 */
export function useCreateOrder() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (payload: ICreateOrderRequest) => createOrder(payload),
    onSuccess: (response) => {
      const isValid = getValidData(response);
      if (isValid) {
        toast.success("Tạo đơn hàng thành công", {
          position: "top-center",
        });

        // Redirect sang trang order detail
        if (isValid.orderId) {
          navigate(`/thanh-toan/${isValid.orderId}`);
        }
      } else {
        toast.error(response.message ?? "Tạo đơn hàng thất bại", {
          position: "top-center",
        });
      }
    },
    onError: (error) => {
      console.error("Error creating order:", error);
      toast.error("Tạo đơn hàng thất bại, vui lòng thử lại", {
        position: "top-center",
      });
    },
  });
}

/**
 * Lấy thông tin chi tiết đơn hàng
 */
export function useGetOrder(id: string) {
  return useQuery({
    queryKey: orderKeys.detail(id),
    queryFn: async () => {
      const response = await getOrder(id);

      return response;
    },
    staleTime: 30_000,
    retry: 1,
    enabled: !!id,
  });
}

/**
 * Checkout đơn hàng (thanh toán và hoàn tất)
 */
export function useCheckoutOrder(orderId: number) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ICheckoutRequest) => checkoutOrder(payload, orderId),
    onSuccess: (response) => {
      const isValid = getValidData(response);
      if (isValid) {
        toast.success(response.message ?? "Đặt hàng thành công", {
          position: "top-center",
        });

        // Invalidate cart queries để làm mới giỏ hàng sau khi checkout
        queryClient.invalidateQueries({ queryKey: ["cart"] });


        navigate(`/gio-hang`);
      } else {
        toast.error(response.message ?? "Đặt hàng thất bại", {
          position: "top-center",
        });
      }
    },
    onError: (error) => {
      console.error("Error checkout order:", error);
      toast.error("Đặt hàng thất bại, vui lòng thử lại", {
        position: "top-center",
      });
    },
  });
}
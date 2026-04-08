import { useMutation, useQuery } from "@tanstack/react-query";
import {
  getAllCart,
  createCart,
  updateCart,
  removeCart,
} from "@/services/cart.service";
import {
  IAddCart,
  IDeleteCartRequest,
  IUpdateCartRequest,
} from "@/interfaces/model/ICart.interface";
import { useCartStore } from "@/stores/useCart.store";
import { useAuthStore } from "@/stores/auth.store";
import { getValidData } from "@/lib/common.until";
import { toast } from "sonner";

export const cartKeys = {
  all: ["cart"] as const,
  list: () => [...cartKeys.all, "list"] as const,
};

/**
 * Fetch toàn bộ cart từ API, chỉ chạy khi đã đăng nhập, và sync vào Zustand store
 */
export function useGetAllCart() {
  const setInitCart = useCartStore((state) => state.setInitCart);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: cartKeys.list(),
    queryFn: async () => {
      const response = await getAllCart();
      const isValid = getValidData(response);
      if (isValid) {
        setInitCart(isValid);
      }

      return isValid;
    },
    staleTime: 30_000,
    retry: 1,
    enabled: isAuthenticated,
  });
}

/**
 * Thêm sản phẩm vào giỏ. Có toast báo thành công/thất bại và sync store.
 */
export function useCreateCart() {
  const addItems = useCartStore((state) => state.addItems);

  return useMutation({
    mutationFn: (payload: IAddCart[]) => createCart(payload),
    onSuccess: (response) => {
      const isValid = getValidData(response);
      if (isValid) {
        addItems(isValid);
        toast.success(response.message ?? "Đã thêm vào giỏ hàng", {
          position: "top-center",
        });
      } else {
        toast.error(response.message ?? "Thêm vào giỏ thất bại", {
          position: "top-center",
        });
      }
    },
    onError: (error) => {
      console.error("Error adding to cart:", error);
      toast.error("Thêm vào giỏ thất bại, vui lòng thử lại", {
        position: "top-center",
      });
    },
  });
}

/**
 * Cập nhật số lượng sản phẩm trong giỏ
 */
export function useUpdateCart() {
  const updateQuantity = useCartStore((state) => state.updateQuantity);

  return useMutation({
    mutationFn: (payload: IUpdateCartRequest) => updateCart(payload),
    onSuccess: (response, variables) => {
      if (response.data && response.data.length > 0) {
        response.data.forEach((item) => {
          updateQuantity(item.id, item.quantity, item.totalPrice);
        });
      } else {
        variables.items.forEach((item) => {
          updateQuantity(item.cartId, item.quantity);
        });
      }
    },
    onError: (error) => {
      console.error("Error updating cart:", error);
    },
  });
}

/**
 * Xóa sản phẩm khỏi giỏ
 */
export function useRemoveCart() {
  const removeItems = useCartStore((state) => state.removeItems);

  return useMutation({
    mutationFn: (payload: IDeleteCartRequest) => removeCart(payload),
    onSuccess: (response, variables) => {
      if (response.ids && response.ids.length > 0) {
        removeItems(response.ids);
      } else {
        const idsToRemove = variables.items.map((item) => item.cartId);
        removeItems(idsToRemove);
      }
    },
    onError: (error) => {
      console.error("Error removing from cart:", error);
    },
  });
}

/**
 * Mua ngay: Thêm vào giỏ và tạo đơn hàng để chuyển thẳng tới trang thanh toán
 */
export function useBuyNow() {
  const addItems = useCartStore((state) => state.addItems);

  return useMutation({
    mutationFn: async (payload: IAddCart[]) => {
      // Step 1: Add to cart
      const cartResponse = await createCart(payload);
      return cartResponse;
    },
    onSuccess: (response) => {
      const cartItems = getValidData(response);
      if (cartItems && cartItems.length > 0) {
        // Sync giỏ hàng
        addItems(cartItems);
      } else {
        toast.error(response.message ?? "Thêm vào giỏ thất bại", {
          position: "top-center",
        });
      }
    },
    onError: (error) => {
      console.error("Error in buy now:", error);
      toast.error("Mua ngay thất bại, vui lòng thử lại", {
        position: "top-center",
      });
    },
  });
}


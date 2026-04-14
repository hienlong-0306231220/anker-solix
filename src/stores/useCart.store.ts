import { ICart, ICartProduct } from "@/interfaces/model/ICart.interface";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface CartState {
  cart: ICart;
  selectedIds: number[];
  setInitCart: (cart: ICart) => void;
  addItems: (items: ICartProduct[]) => void;
  updateQuantity: (id: number, quantity: number, totalPrice?: number) => void;
  removeItems: (ids: number[]) => void;
  clearCart: () => void;
  toggleSelect: (id: number) => void;
  selectAll: () => void;
  deselectAll: () => void;
  getSelectedTotal: () => { totalItems: number; totalAmount: number };
  getSelectedItems: () => ICartProduct[];
}

export const useCartStore = create(
  persist<CartState>(
    (set, get) => ({
      cart: {
        items: [],
        totalItems: 0,
        totalAmount: 0,
      },
      selectedIds: [],

      // Khởi tạo cart từ API và reset lựa chọn
      setInitCart: (cart: ICart) =>
        set({
          cart,
          selectedIds: [],
        }),

      // Thêm hoặc cập nhật items
      addItems: (newItems: ICartProduct[]) =>
        set((state) => {
          let updatedItems = [...state.cart.items];

          newItems.forEach((item) => {
            const idx = updatedItems.findIndex((i) => i.id === item.id);
            if (idx !== -1) {
              updatedItems[idx] = {
                ...updatedItems[idx],
                quantity: item.quantity,
                totalPrice: item.totalPrice,
              };
            } else {
              updatedItems.push(item);
            }
          });

          const totalItems = updatedItems.length;
          const totalAmount = updatedItems.reduce(
            (sum, i) => sum + i.totalPrice,
            0
          );

          return {
            cart: {
              ...state.cart,
              items: updatedItems,
              totalItems,
              totalAmount,
            },
            selectedIds: state.selectedIds.filter((id) =>
              updatedItems.some((item) => item.id === id)
            ),
          };
        }),

      // Cập nhật số lượng 1 item
      updateQuantity: (id: number, quantity: number, totalPrice?: number) =>
        set((state) => {
          const updatedItems = state.cart.items.map((item) =>
            item.id === id
              ? {
                  ...item,
                  quantity,
                  totalPrice:
                    typeof totalPrice === "number"
                      ? totalPrice
                      : quantity * item.priceBase,
                }
              : item
          );

          const totalItems = updatedItems.length;
          const totalAmount = updatedItems.reduce(
            (sum, item) => sum + item.totalPrice,
            0
          );

          return {
            cart: {
              ...state.cart,
              items: updatedItems,
              totalItems,
              totalAmount,
            },
          };
        }),

      // Xóa items theo IDs và bỏ chọn nếu đang chọn
      removeItems: (ids: number[]) =>
        set((state) => {
          const updatedItems = state.cart.items.filter(
            (item) => !ids.includes(item.id)
          );

          const totalItems = updatedItems.length;
          const totalAmount = updatedItems.reduce(
            (sum, item) => sum + item.totalPrice,
            0
          );

          return {
            cart: {
              ...state.cart,
              items: updatedItems,
              totalItems,
              totalAmount,
            },
            selectedIds: state.selectedIds.filter((id) => !ids.includes(id)),
          };
        }),

      // Xóa toàn bộ giỏ hàng và lựa chọn
      clearCart: () =>
        set({
          cart: {
            items: [],
            totalItems: 0,
            totalAmount: 0,
          },
          selectedIds: [],
        }),

      toggleSelect: (id: number) =>
        set((state) => {
          const exists = state.selectedIds.includes(id);
          const nextSelected = exists
            ? state.selectedIds.filter((s) => s !== id)
            : [...state.selectedIds, id];
          return { selectedIds: nextSelected };
        }),

      selectAll: () =>
        set((state) => ({
          selectedIds: state.cart.items.map((item) => item.id),
        })),

      deselectAll: () => set({ selectedIds: [] }),

      getSelectedTotal: () => {
        const selectedSet = new Set(get().selectedIds);
        const selectedItems = get().cart.items.filter((item) =>
          selectedSet.has(item.id)
        );

        const totalItems = selectedItems.reduce(
          (sum, item) => sum + item.quantity,
          0
        );
        const totalAmount = selectedItems.reduce(
          (sum, item) => sum + item.totalPrice,
          0
        );

        return { totalItems, totalAmount };
      },

      getSelectedItems: () => {
        const selectedSet = new Set(get().selectedIds);
        return get().cart.items.filter((item) => selectedSet.has(item.id));
      },
    }),
    {
      name: "cart-storage",
    }
  )
);

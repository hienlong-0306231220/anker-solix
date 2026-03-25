import { CONST_VALUES_COOKIES } from "@/constants/config.constant";
import { IUser } from "@/interfaces/model/IUser.interface";
import { logout as logoutService } from "@/services/auth.service";
import { useCartStore } from "@/stores/useCart.store";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type AuthState = {
  token: string | null;
  user: IUser | null;
  isAuthenticated: boolean;
  login: (payload: { token: string; user?: IUser | null }) => void;
  logout: (options?: { skipApi?: boolean }) => Promise<void>;
  /** Update user data after profile update - Added for profile update feature */
  setUser: (user: IUser) => void;
};

const syncTokenStorage = (token: string | null) => {
  if (token) {
    localStorage.setItem(CONST_VALUES_COOKIES.TOKEN, token);
  } else {
    localStorage.removeItem(CONST_VALUES_COOKIES.TOKEN);
  }
};

const initialToken =
  typeof window !== "undefined"
    ? localStorage.getItem(CONST_VALUES_COOKIES.TOKEN)
    : null;

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: initialToken,
      user: null,
      isAuthenticated: Boolean(initialToken),
      login: ({ token, user }) => {
        syncTokenStorage(token);
        set({
          token,
          user: user ?? null,
          isAuthenticated: true,
        });
      },
      logout: async (options) => {
        if (!options?.skipApi) {
          try {
            await logoutService();
          } catch (error) {
            console.error("Logout API failed", error);
          }
        }
        syncTokenStorage(null);
        useCartStore.getState().clearCart();
        useCartStore.persist.clearStorage();
        set({
          token: null,
          user: null,
          isAuthenticated: false,
        });
      },
      /** Update user data in store - Used after profile update success */
      setUser: (user) => {
        set({ user });
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        token: state.token,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
      onRehydrateStorage: () => (state) => {
        if (state?.token) {
          syncTokenStorage(state.token);
        }
      },
    },
  ),
);

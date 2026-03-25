import { useMutation, useQuery } from "@tanstack/react-query";
import {
  IAuthLogin,
  IAuthRegister,
  IAuthUpdateRequest,
  IChangePasswordRequest,
} from "@/interfaces/model/IAuth.interface";
import {
  authLogin,
  getMe,
  logout,
  register,
  updateProfile,
  forgotPassword,
  changePassword,
} from "@/services/auth.service";
import { toast } from "sonner";
import { getValidData } from "@/lib/common.until";
import { useAuthStore } from "@/stores/auth.store";

export const authKeys = {
  all: ["auth"] as const,
  me: () => [...authKeys.all, "me"] as const,
};

export function useAuthLogin() {
  return useMutation({
    mutationFn: (body: IAuthLogin) => authLogin(body),
    onSuccess: (data) => {
      if (getValidData(data)) {
        toast.success(data.message, {
          description: "Chào mừng bạn đến với hệ thống",
          position: "top-center",
        });
      } else {
        toast.error(data.message, {
          position: "top-center",
        });
      }
    },
    onError: (error) => {
      toast.error(error.message || "Đăng nhập thất bại", {
        position: "top-center",
      });
    },
  });
}

export function useAuthRegister() {
  return useMutation({
    mutationFn: (body: IAuthRegister) => register(body),
    onSuccess: (data) => {
      if (getValidData(data)) {
        toast.success(data.message, {
          description: "Chào mừng bạn đến với hệ thống",
          position: "top-center",
        });
      } else {
        toast.error(data.message || "Đăng ký thất bại, vui lòng kiểm tra lại thông tin", {
          position: "top-center",
        });
        // Log validation errors from server
        console.error("Registration failed:", data);
      }
    },
    onError: (error) => {
      // console.error("Registration error:", error);
      toast.error(error.message || "Đăng ký thất bại. Vui lòng thử lại.", {
        position: "top-center",
      });
    },
  });
}

type UseGetMeOptions = {
  enabled?: boolean;
};

export function useGetMe(options?: UseGetMeOptions) {
  return useQuery({
    queryKey: authKeys.me(),
    queryFn: () => getMe(),
    staleTime: 30_000,
    retry: 1,
    enabled: options?.enabled ?? true,
  });
}

export function useAuthLogout() {
  const logoutStore = useAuthStore((state) => state.logout);

  return useMutation({
    mutationFn: () => logout(),
    onSuccess: (data) => {
      if (data?.error_code === 200 || data?.status) {
        toast.success("Đăng xuất thành công", {
          position: "top-center",
        });
      } else {
        toast.error("Đăng xuất thất bại", {
          position: "top-center",
        });
      }
    },
    onError: () => {
      toast.error("Đăng xuất thất bại, đã xoá phiên cục bộ", {
        position: "top-center",
      });
    },
    onSettled: () => {
      logoutStore({ skipApi: true });
    },
  });
}

/**
 * Hook for updating user profile
 * - Calls updateProfile API
 * - Updates user data in store on success
 * - Shows toast notification for success/error
 */
export function useAuthUpdate() {
  const setUser = useAuthStore((state) => state.setUser);

  return useMutation({
    mutationFn: (body: IAuthUpdateRequest) => updateProfile(body),
    onSuccess: (data) => {
      if (getValidData(data)) {
        toast.success(data.message ?? "Cập nhật thành công", {
          position: "top-center",
        });
        // Update user data in store after successful update
        if (data.data) {
          setUser(data.data);
        }
      } else {
        toast.error(data.message ?? "Cập nhật thất bại", {
          position: "top-center",
        });
      }
    },
    onError: (error) => {
      // Debug: Log full error details
      console.error("Update profile error:", error);
      toast.error("Cập nhật thất bại. Vui lòng thử lại.", {
        position: "top-center",
      });
    },
  });
}

/**
 * Hook for forgot password
 * - Sends forgot password request to API
 * - Shows toast notification for success/error
 */
export function useForgotPassword() {
  return useMutation({
    mutationFn: (identity: string) => forgotPassword({ identity }),
    onSuccess: (data) => {
      if (data?.status || data?.error_code === 200) {
        toast.success(data.message || "Đã gửi email khôi phục mật khẩu", {
          description: "Vui lòng kiểm tra email của bạn",
          position: "top-center",
        });
      } else {
        toast.error(data.message, {
          position: "top-center",
        });
      }
    },
    onError: (error) => {
      toast.error(error.message, {
        position: "top-center",
      });
    },
  });
}

/**
 * Hook for change password
 * - Sends change password request to API
 * - Shows toast notification for success/error
 */
export function useChangePassword() {
  return useMutation({
    mutationFn: (body: IChangePasswordRequest) => changePassword(body),
    onSuccess: (data) => {
      if (data?.status || data?.error_code === 200) {
        toast.success(data.message || "Đổi mật khẩu thành công", {
          description: "Mật khẩu của bạn đã được cập nhật",
          position: "top-center",
        });
      } else {
        toast.error(data.message || "Đổi mật khẩu thất bại", {
          position: "top-center",
        });
      }
    },
    onError: (error) => {
      toast.error(error.message || "Đổi mật khẩu thất bại. Vui lòng thử lại.", {
        position: "top-center",
      });
    },
  });
}

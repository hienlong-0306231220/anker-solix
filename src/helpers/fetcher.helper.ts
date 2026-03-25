import { CONST_APIS } from "@/constants/apis.constant";
import { CONST_VALUES_COOKIES } from "@/constants/config.constant";
import { useAuthStore } from "@/stores/auth.store";

export const fetcher = async <T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> => {
  const token = localStorage.getItem(CONST_VALUES_COOKIES.TOKEN);
  const headers: Record<string, string> = {
    // "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers as Record<string, string>),
  };
  if (!(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }

  try {
    const response = await fetch(`${CONST_APIS.SERVER_URL}/${endpoint}`, {
      ...options,
      headers,
    });

    // Kiểm tra response status
    if (!response.ok) {
      if (response.status === 401) {
        useAuthStore.getState().logout({ skipApi: true });
      }
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.message || `HTTP error! status: ${response.status}`
      );
    }

    return response.json() as Promise<T>;
  } catch (error) {
    console.error("Fetcher error:", error);
    throw error;
  }
};

import { useEffect } from "react";
import { useAuthStore } from "@/stores/auth.store";
import { useGetMe } from "@/features/auth.feature";

function AuthSessionWatcher() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const logoutLocal = useAuthStore((state) => state.logout);
  const { data: meData, error: meError } = useGetMe({
    enabled: isAuthenticated,
  });

  // Khi nhận response thành công nhưng token hết hạn/401
  useEffect(() => {
    if (!isAuthenticated || !meData) return;

    if (meData.error_code === 401) {
      logoutLocal({ skipApi: true });
    }
  }, [isAuthenticated, logoutLocal, meData]);

    useEffect(() => {
    if (!isAuthenticated || !meError) return;

    if (meError instanceof Error && meError.message.includes("401")) {
      logoutLocal({ skipApi: true });
    }
  }, [isAuthenticated, logoutLocal, meError]);

  return null;
}

export default AuthSessionWatcher;

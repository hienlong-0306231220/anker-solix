import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Phone } from "lucide-react";
import { brand } from "@/constants/values.constant";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuthLogin } from "@/features/auth.feature";
import { useAuthStore } from "@/stores/auth.store";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getValidData } from "@/lib/common.until";
import { loginSchema } from "@/schema";
import { ForgotPasswordModal } from "./ForgotPasswordModal";

type LoginFormValues = z.infer<typeof loginSchema>;

function FormLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const { mutate, isPending } = useAuthLogin();
  const login = useAuthStore((state) => state.login);
  const [showPassword, setShowPassword] = useState(false);
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: "", password: "" },
  });

  const redirectPath = useMemo(() => {
    const state = location.state as { from?: string } | undefined;
    if (state?.from && !state.from.includes("/dang-nhap") && !state.from.includes("/dang-ky")) {
      return state.from;
    }
    return "/";
  }, [location.state]);

  const onSubmit = (values: LoginFormValues) => {
    mutate(
      { ...values, brand },
      {
        onSuccess: (data) => {
          const validData = getValidData(data);

          if (!validData || !data.token) {
            return;
          }

          login({ token: data.token, user: data.data });
          navigate(redirectPath, { replace: true });
        },
      },
    );
  };

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-xl py-6 space-y-6"
      >
        <div className="space-y-1.5">
          <label htmlFor="username" className="text-sm font-medium text-text_primary">
            Tên đăng nhập
          </label>
          <Input
            id="username"
            placeholder="Tên đăng nhập"
            autoComplete="username"
            {...register("username")}
            aria-invalid={!!errors.username}
          />
          {errors.username?.message && (
            <p className="text-sm text-red-500">{errors.username.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="password" className="text-sm font-medium text-text_primary">
            Mật khẩu
          </label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              autoComplete="current-password"
              {...register("password")}
              aria-invalid={!!errors.password}
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
              <span className="sr-only">
                {showPassword ? "Hide password" : "Show password"}
              </span>
            </button>
          </div>
          {errors.password?.message && (
            <p className="text-sm text-red-500">{errors.password.message}</p>
          )}
        </div>
        {/* ========*/}
        <div className="text-right">
          <button
            type="button"
            onClick={() => setIsForgotPasswordOpen(true)}
            className="text-sm text-primary underline focus:outline-none hover:text-primary/80"
          >
            Quên mật khẩu
          </button>
        </div>
        <Button
          type="submit"
          className="w-full text-white font-extrabold bg-primary"
          disabled={isPending}
        >
          {isPending ? "Đang đăng nhập..." : "Đăng nhập"}
        </Button>

        <div className="mt-6 rounded-lg border border-primary bg-primary/10 p-5">
          <h3 className="mb-1 text-base font-bold text-primary">
            Chưa có tài khoản?
          </h3>
          <p className="mb-3 text-sm text-text_primary">
            Liên hệ để đăng ký tài khoản
          </p>

          <div className="mb-4 flex items-center overflow-hidden rounded bg-white shadow-sm">
            <div className="flex h-full items-center border-l-[6px] border-primary py-2 pl-3">
              <div className="rounded-full bg-primary/100 p-1.5 transition-transform duration-300 hover:scale-110">
                <Phone className="h-5 w-5 text-white" />
              </div>
            </div>
            <span className="ml-3 text-md font-bold text-blue-900">
              Hotline: 0938.869.759
            </span>
          </div>

          <Link
            to="/dang-ky"
            className="block w-full rounded bg-primary border border-primary py-2.5 text-center font-bold text-white hover:bg-primary/80"
          >
            Đăng ký tài khoản
          </Link>
        </div>

        <div className="mt-4 rounded-lg bg-blue-50 p-4">
          <h3 className="mb-2 font-bold text-primary">
            Ưu đãi dành cho đối tác
          </h3>
          <ul className="space-y-2 pl-5">
            {[
              "Ưu đãi mua hàng & báo giá hàng ngày",
              "Theo dõi đơn hàng & điểm thưởng",
              "Tin tức & khuyến mại mới nhất"
            ].map((item, index) => (
              <li key={index} className="list-disc text-sm text-text_primary">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </form>
      <ForgotPasswordModal
        isOpen={isForgotPasswordOpen}
        onClose={() => setIsForgotPasswordOpen(false)}
      />
    </>
  );
}

export default FormLogin;

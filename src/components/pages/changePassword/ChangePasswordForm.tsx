import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    changePasswordSchema,
    ChangePasswordFormValues
} from "@/schema/auth.schema";
import { useNavigate } from "react-router-dom";
import { useChangePassword } from "@/features/auth.feature";

export default function ChangePasswordForm() {
    const navigate = useNavigate();
    const { mutate, isPending } = useChangePassword();
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isValid },
    } = useForm<ChangePasswordFormValues>({
        resolver: zodResolver(changePasswordSchema),
        mode: "onChange",
        defaultValues: {
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
        },
    });

    const onSubmit = (values: ChangePasswordFormValues) => {
        mutate(
            {
                old_password: values.currentPassword,
                new_password: values.newPassword,
                new_password_confirmation: values.confirmPassword,
            },
            {
                onSuccess: (data) => {
                    if (data?.status || data?.error_code === 200) {
                        reset();
                        navigate("/");
                    }
                },
            }
        );
    };

    const handleCancel = () => {
        reset();
        navigate(-1);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-xl py-6 space-y-6">
            {/* Current Password */}
            <div className="space-y-1.5">
                <label htmlFor="currentPassword" className="text-sm font-medium text-text_primary">
                    Mật khẩu hiện tại
                </label>
                <div className="relative">
                    <Input
                        id="currentPassword"
                        type={showCurrentPassword ? "text" : "password"}
                        placeholder="••••••••"
                        autoComplete="current-password"
                        {...register("currentPassword")}
                        aria-invalid={!!errors.currentPassword}
                        className="pr-10"
                    />
                    <button
                        type="button"
                        tabIndex={-1}
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                    >
                        {showCurrentPassword ? (
                            <EyeOff className="h-4 w-4" />
                        ) : (
                            <Eye className="h-4 w-4" />
                        )}
                        <span className="sr-only">
                            {showCurrentPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                        </span>
                    </button>
                </div>
                {errors.currentPassword?.message && (
                    <p className="text-sm text-red-500">{errors.currentPassword.message}</p>
                )}
            </div>

            {/* New Password */}
            <div className="space-y-1.5">
                <label htmlFor="newPassword" className="text-sm font-medium text-text_primary">
                    Mật khẩu mới
                </label>
                <div className="relative">
                    <Input
                        id="newPassword"
                        type={showNewPassword ? "text" : "password"}
                        placeholder="••••••••"
                        autoComplete="new-password"
                        {...register("newPassword")}
                        aria-invalid={!!errors.newPassword}
                        className="pr-10"
                    />
                    <button
                        type="button"
                        tabIndex={-1}
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                    >
                        {showNewPassword ? (
                            <EyeOff className="h-4 w-4" />
                        ) : (
                            <Eye className="h-4 w-4" />
                        )}
                        <span className="sr-only">
                            {showNewPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                        </span>
                    </button>
                </div>
                {errors.newPassword?.message && (
                    <p className="text-sm text-red-500">{errors.newPassword.message}</p>
                )}
            </div>

            {/* Confirm Password */}
            <div className="space-y-1.5">
                <label htmlFor="confirmPassword" className="text-sm font-medium text-text_primary">
                    Xác nhận mật khẩu mới
                </label>
                <div className="relative">
                    <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="••••••••"
                        autoComplete="new-password"
                        {...register("confirmPassword")}
                        aria-invalid={!!errors.confirmPassword}
                        className="pr-10"
                    />
                    <button
                        type="button"
                        tabIndex={-1}
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                    >
                        {showConfirmPassword ? (
                            <EyeOff className="h-4 w-4" />
                        ) : (
                            <Eye className="h-4 w-4" />
                        )}
                        <span className="sr-only">
                            {showConfirmPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                        </span>
                    </button>
                </div>
                {errors.confirmPassword?.message && (
                    <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>
                )}
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-4">
                <Button
                    type="button"
                    variant="outline"
                    onClick={handleCancel}
                    className="flex-1 text-primary border-primary hover:bg-primary/10 font-semibold"
                >
                    Hủy
                </Button>
                <Button
                    type="submit"
                    disabled={isPending || !isValid}
                    className="flex-1 text-white font-extrabold bg-primary hover:bg-primary/80"
                >
                    {isPending ? "Đang xử lý..." : "Đổi mật khẩu"}
                </Button>
            </div>
        </form>
    );
}
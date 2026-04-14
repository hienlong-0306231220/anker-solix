import { ReactNode, useState } from "react";
import { UseFormRegisterReturn, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, RegisterFormValues } from "@/schema/auth.schema";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { brand } from "@/constants/values.constant";
import { useAuthRegister } from "@/features/auth.feature";
import { IAuthRegister } from "@/interfaces/model/IAuth.interface";
import { useNavigate } from "react-router-dom";
import { getValidData } from "@/lib/common.until";

type FieldWrapperProps = {
    label: string;
    required?: boolean;
    error?: string;
    className?: string;
    children: ReactNode;
};

type PasswordFieldProps = {
    label: string;
    placeholder: string;
    registration: UseFormRegisterReturn;
    error?: string;
    isVisible: boolean;
    onToggle: () => void;
};

function FieldWrapper({
    label,
    required,
    error,
    className,
    children,
}: FieldWrapperProps) {
    return (
        <div className={cn("space-y-2", className)}>
            <label className="text-sm font-medium text-text_primary">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            {children}
            {error && <p className="text-sm text-red-500">{error}</p>}
        </div>
    );
}

function PasswordField({
    label,
    placeholder,
    registration,
    error,
    isVisible,
    onToggle,
}: PasswordFieldProps) {
    return (
        <FieldWrapper label={label} required error={error}>
            <div className="relative">
                <Input
                    type={isVisible ? "text" : "password"}
                    placeholder={placeholder}
                    {...registration}
                    className="pr-10"
                />
                <button
                    type="button"
                    onClick={onToggle}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                    aria-label={isVisible ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                >
                    {isVisible ? (
                        <EyeOff className="h-4 w-4" />
                    ) : (
                        <Eye className="h-4 w-4" />
                    )}
                </button>
            </div>
        </FieldWrapper>
    );
}

export default function RegisterForm() {
    const navigate = useNavigate();
    const registerMutation = useAuthRegister();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterFormValues>({
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        resolver: zodResolver(registerSchema) as any,
        defaultValues: {
            type: "visitor",
            provider: "credentials",
            brand: brand,
        },
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const errorMessage = (message: unknown) =>
        typeof message === "string" ? message : undefined;

    // Helper function to format date as dd-mm-yyyy (API requirement)
    const formatDate = (date: Date): string => {
        const day = String(date.getDate()).padStart(2, "0");
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
    };

    const onSubmit = async (data: RegisterFormValues) => {
        // Format birthday as dd-mm-yyyy and prepare payload
        const payload: IAuthRegister = {
            ...data,
            birthday: formatDate(data.birthday),
            type: "visitor",
            brand: data.brand || brand,
        };

        registerMutation.mutate(payload, {
            onSuccess: (responseData) => {
                // Redirect to homepage if registration successful
                if (getValidData(responseData)) {
                    navigate("/dang-nhap");
                }
            },
        });
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="w-full max-w-none py-8 space-y-10"
        >
            <section className="space-y-5 border-b border-[#d8e7f3] pb-8">
                <div className="space-y-1">
                    <h2 className="text-xl font-semibold text-text_primary">Thông tin tài khoản</h2>
                    
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <FieldWrapper
                        label="Tên đăng nhập"
                        required
                        error={errorMessage(errors.username?.message)}
                    >
                        <Input placeholder="Nhập tên đăng nhập" {...register("username")} />
                    </FieldWrapper>

                    <FieldWrapper
                        label="Email"
                        required
                        error={errorMessage(errors.email?.message)}
                    >
                        <Input type="email" placeholder="email@example.com" {...register("email")} />
                    </FieldWrapper>

                    <PasswordField
                        label="Mật khẩu"
                        placeholder="******"
                        registration={register("password")}
                        error={errorMessage(errors.password?.message)}
                        isVisible={showPassword}
                        onToggle={() => setShowPassword((prev) => !prev)}
                    />

                    <PasswordField
                        label="Xác nhận mật khẩu"
                        placeholder="******"
                        registration={register("password_confirmation")}
                        error={errorMessage(errors.password_confirmation?.message)}
                        isVisible={showConfirmPassword}
                        onToggle={() => setShowConfirmPassword((prev) => !prev)}
                    />
                </div>
            </section>

            <section className="space-y-5 border-b border-[#d8e7f3] pb-8">
                <div className="space-y-1">
                    <h2 className="text-xl font-semibold text-text_primary">Thông tin cá nhân</h2>
                    
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <FieldWrapper
                        label="Họ và tên"
                        required
                        error={errorMessage(errors.fullName?.message)}
                    >
                        <Input placeholder="Nhập họ và tên" {...register("fullName")} />
                    </FieldWrapper>

                    <FieldWrapper
                        label="Số điện thoại"
                        required
                        error={errorMessage(errors.phone?.message)}
                    >
                        <Input placeholder="09xxxxxxxxx" {...register("phone")} />
                    </FieldWrapper>

                    <FieldWrapper
                        label="Ngày sinh"
                        required
                        error={errorMessage(errors.birthday?.message)}
                    >
                        <Input
                            type="date"
                            {...register("birthday")}
                            className="bg-white text-text_primary [color-scheme:light]"
                        />
                    </FieldWrapper>

                    <FieldWrapper
                        label="Địa chỉ"
                        required
                        error={errorMessage(errors.address?.message)}
                    >
                        <Input placeholder="Nhập địa chỉ" {...register("address")} />
                    </FieldWrapper>
                </div>
            </section>

            <div className="pt-1">
                <Button
                    type="submit"
                    className="w-full text-white font-extrabold bg-primary"
                    disabled={registerMutation.isPending}
                >
                    {registerMutation.isPending ? "Đang xử lý..." : "Đăng ký"}
                </Button>
            </div>
        </form>
    );
}

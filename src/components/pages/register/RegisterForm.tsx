import { useState } from "react";
import { useForm } from "react-hook-form";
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

export default function RegisterForm() {
    const navigate = useNavigate();
    const registerMutation = useAuthRegister();

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<RegisterFormValues>({
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        resolver: zodResolver(registerSchema) as any,
        defaultValues: {
            type: "agent",
            provider: "credentials",
            brand: brand,
        },
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const userType = watch("type");

    // Helper function to format date as dd-mm-yyyy (API requirement)
    const formatDate = (date: Date): string => {
        const day = String(date.getDate()).padStart(2, "0");
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
    };

    const onSubmit = async (data: RegisterFormValues) => {
        // Format birthday as dd-mm-yyyy and prepare payload
        const payload = {
            ...data,
            birthday: formatDate(data.birthday),
            // Ensure optional fields have empty string if undefined
            deliveryAddress: data.deliveryAddress || "",
            reciptentName: data.reciptentName || "",
            companyName: data.companyName || "",
            taxCode: data.taxCode || "",
            companyAddress: data.companyAddress || "",
            companyPhone: data.companyPhone || "",
            companyEmail: data.companyEmail || "",
            brand: data.brand || brand,
        };

        registerMutation.mutate(payload as unknown as IAuthRegister, {
            onSuccess: (responseData) => {
                // Redirect to homepage if registration successful
                if (getValidData(responseData)) {
                    navigate("/dang-nhap");
                }
            },
        });
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Account Type Selection */}
            <div className="space-y-2">
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Lựa chọn vai trò của bạn <span className="text-red-500">*</span>
                </label>
                <select
                    {...register("type")}
                    className={cn(
                        "flex h-10 w-full rounded-md border border-input bg-white text-text_primary [color-scheme:light] px-3 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                    )}
                >
                    <option value="agent">Đại lý</option>
                    <option value="visitor">Khách lẻ</option>
                </select>
                {errors.type && (
                    <p className="text-sm font-medium text-destructive text-red-500">
                        {(errors.type as any)?.message}
                    </p>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Common Fields */}
                <div className="space-y-2">
                    <label className="text-sm font-medium">Họ và tên <span className="text-red-500">*</span></label>
                    <Input placeholder="Nhập họ và tên" {...register("fullName")} />
                    {errors.fullName && <p className="text-sm text-red-500">{errors.fullName.message}</p>}
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium">Tên đăng nhập <span className="text-red-500">*</span></label>
                    <Input placeholder="Nhập tên đăng nhập" {...register("username")} />
                    {errors.username && <p className="text-sm text-red-500">{errors.username.message}</p>}
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium">Email <span className="text-red-500">*</span></label>
                    <Input type="email" placeholder="email@example.com" {...register("email")} />
                    {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium">Số điện thoại <span className="text-red-500">*</span></label>
                    <Input placeholder="09xxxxxxxxx" {...register("phone")} />
                    {errors.phone && <p className="text-sm text-red-500">{errors.phone.message}</p>}
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium">Ngày sinh <span className="text-red-500">*</span></label>
                    <Input
                        type="date"
                        {...register("birthday")}
                        className="bg-white text-text_primary [color-scheme:light]"
                    />
                    {errors.birthday && <p className="text-sm text-red-500">{errors.birthday.message}</p>}
                </div>



                <div className="space-y-2">
                    <label className="text-sm font-medium">Địa chỉ <span className="text-red-500">*</span></label>
                    <Input placeholder="Nhập địa chỉ" {...register("address")} />
                    {errors.address && <p className="text-sm text-red-500">{errors.address.message}</p>}
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium">Mật khẩu <span className="text-red-500">*</span></label>
                    <div className="relative">
                        <Input
                            type={showPassword ? "text" : "password"}
                            placeholder="******"
                            {...register("password")}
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
                    {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium">Xác nhận mật khẩu <span className="text-red-500">*</span></label>
                    <div className="relative">
                        <Input
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="******"
                            {...register("password_confirmation")}
                            className="pr-10"
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                        >
                            {showConfirmPassword ? (
                                <EyeOff className="h-4 w-4" />
                            ) : (
                                <Eye className="h-4 w-4" />
                            )}
                            <span className="sr-only">
                                {showConfirmPassword ? "Hide password" : "Show password"}
                            </span>
                        </button>
                    </div>
                    {errors.password_confirmation && <p className="text-sm text-red-500">{errors.password_confirmation.message}</p>}
                </div>
            </div>

            {/* Agent Specific Fields */}
            {userType === "agent" && (
                <div className="space-y-4 pt-4 border-t">
                    <h3 className="text-lg font-semibold">Thông tin đại lý</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Tên công ty <span className="text-red-500">*</span></label>
                            <Input placeholder="Công ty TNHH..." {...register("companyName")} />
                            {errors.companyName && <p className="text-sm text-red-500">{errors.companyName.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Mã số thuế <span className="text-red-500">*</span></label>
                            <Input placeholder="Nhập mã số thuế" {...register("taxCode")} />
                            {errors.taxCode && <p className="text-sm text-red-500">{errors.taxCode.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Email công ty <span className="text-red-500">*</span></label>
                            <Input type="email" placeholder="company@example.com" {...register("companyEmail")} />
                            {errors.companyEmail && <p className="text-sm text-red-500">{errors.companyEmail.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">SĐT công ty <span className="text-red-500">*</span></label>
                            <Input placeholder="SĐT công ty" {...register("companyPhone")} />
                            {errors.companyPhone && <p className="text-sm text-red-500">{errors.companyPhone.message}</p>}
                        </div>

                        <div className="space-y-2 md:col-span-2">
                            <label className="text-sm font-medium">Địa chỉ công ty <span className="text-red-500">*</span></label>
                            <Input placeholder="Địa chỉ công ty" {...register("companyAddress")} />
                            {errors.companyAddress && <p className="text-sm text-red-500">{errors.companyAddress.message}</p>}
                        </div>

                        <div className="space-y-2 md:col-span-2">
                            <label className="text-sm font-medium">Tên người nhận <span className="text-red-500">*</span></label>
                            <Input placeholder="Tên người nhận hàng" {...register("reciptentName")} />
                            {errors.reciptentName && <p className="text-sm text-red-500">{errors.reciptentName.message}</p>}
                        </div>

                        <div className="space-y-2 md:col-span-2">
                            <label className="text-sm font-medium">Địa chỉ giao hàng <span className="text-red-500">*</span></label>
                            <Input placeholder="Địa chỉ giao hàng" {...register("deliveryAddress")} />
                            {errors.deliveryAddress && <p className="text-sm text-red-500">{errors.deliveryAddress.message}</p>}
                        </div>
                    </div>
                </div>
            )}

            <Button type="submit" className="w-full text-white bg-primary border border-primary disabled:opacity-50 disabled:hover:bg-primary disabled:hover:border-primary" disabled={registerMutation.isPending}>
                {registerMutation.isPending ? "Đang xử lý..." : "Đăng ký"}
            </Button>
        </form>
    );
}

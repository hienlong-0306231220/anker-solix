/**
 * ProfileForm Component
 * - Modern UI for user profile management
 * - Toggle between view/edit modes
 * - Conditional display of agent-specific fields (readonly)
 * - Form validation with Zod and react-hook-form
 * - API integration with useAuthUpdate hook
 */
"use client";

import { useState, useEffect } from "react";
import { useForm, UseFormRegister } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

// Store and hooks
import { useAuthStore } from "@/stores/auth.store";
import { useAuthUpdate } from "@/features/auth.feature";

// Schema and types
import {
    profileUpdateSchema,
    ProfileUpdateFormValues,
} from "@/schema/auth.schema";

// UI Components
import { Button } from "@/components/ui/button";

/**
 * Floating Label Input Field Component
 * - Displays label inside the input border
 * - Matches reference design style
 * - Always uses react-hook-form for consistent controlled behavior
 */
interface FloatingInputProps {
    label: string;
    name: keyof ProfileUpdateFormValues | "email";
    type?: string;
    disabled?: boolean;
    error?: string;
    register: UseFormRegister<ProfileUpdateFormValues>;
    isEmailField?: boolean; // Special flag for email which is always readonly
    emailValue?: string; // Email value for display (not managed by form)
}

function FloatingInput({
    label,
    name,
    type = "text",
    disabled = false,
    error,
    register,
    isEmailField = false,
    emailValue = "",
}: FloatingInputProps) {
    // For email field, render separate readonly input
    // For other fields, always use register for consistent controlled behavior
    const inputProps = isEmailField
        ? { value: emailValue, readOnly: true }
        : register(name as keyof ProfileUpdateFormValues);

    return (
        <div className="relative">
            <div
                className={`
          relative rounded-xl border transition-all duration-200
          ${error ? "border-red-400" : "border-slate-200"}
          ${disabled || isEmailField ? "bg-slate-100" : "bg-white"}
        `}
            >
                {/* Floating Label */}
                <label
                    htmlFor={name}
                    className="pointer-events-none absolute left-4 top-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400"
                >
                    {label}
                </label>

                {/* Input Field */}
                <input
                    id={name}
                    type={type}
                    disabled={disabled || isEmailField}
                    className={`
            w-full pt-6 pb-3 px-4 bg-transparent rounded-xl
                    text-slate-900 text-base font-medium
            focus:outline-none
                    disabled:cursor-not-allowed disabled:text-slate-500
          `}
                    {...inputProps}
                />
            </div>

            {/* Error Message */}
            {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
        </div>
    );
}

/**
 * Display-only Field for Agent Info
 * - Always readonly, no edit functionality
 */
interface DisplayFieldProps {
    label: string;
    value: string | null | undefined;
}

function DisplayField({ label, value }: DisplayFieldProps) {
    return (
        <div className="relative rounded-xl border border-slate-200 bg-slate-100">
            <label className="absolute left-4 top-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                {label}
            </label>
            <div className="pt-6 pb-3 px-4 text-base text-slate-600">
                {value || "—"}
            </div>
        </div>
    );
}

/**
 * Main ProfileForm Component
 */
export default function ProfileForm() {
    // Get user data from auth store
    const user = useAuthStore((state) => state.user);

    // Edit mode state
    const [isEditing, setIsEditing] = useState(false);

    // Update mutation hook
    const { mutate: updateProfile, isPending } = useAuthUpdate();

    // Form setup with validation
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ProfileUpdateFormValues>({
        resolver: zodResolver(profileUpdateSchema),
        defaultValues: {
            fullName: user?.fullName || "",
            phone: user?.phone || "",
            birthday: user?.birthday || "",
            address: user?.address || "",
        },
    });

    // Reset form when user data changes, or when toggling out of edit mode
    useEffect(() => {
        if (user) {
            reset({
                fullName: user.fullName || "",
                phone: user.phone || "",
                birthday: user.birthday || "",
                address: user.address || "",
            });
        }
    }, [user, reset]);

    // Handle cancel - reset form and exit edit mode
    const handleCancel = () => {
        if (user) {
            reset({
                fullName: user.fullName || "",
                phone: user.phone || "",
                birthday: user.birthday || "",
                address: user.address || "",
            });
        }
        setIsEditing(false);
    };

    // Handle form submission
    const onSubmit = (data: ProfileUpdateFormValues) => {
        // Convert birthday format from "/" to "-" before sending to API
        // This allows users to input either format (dd/mm/yyyy or dd-mm-yyyy)
        const formattedData = {
            ...data,
            birthday: data.birthday?.replace(/\//g, "-") || "",
        };

        updateProfile(formattedData, {
            onSuccess: (response) => {
                if (response?.status) {
                    setIsEditing(false);
                }
            },
        });
    };

    // Check if user is agent type
    const isAgent = user?.type === "agent";

    return (
        <div className="mx-auto w-full">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <div className="flex flex-col gap-4 border-b border-slate-200 px-6 py-5 md:flex-row md:items-center md:justify-between md:px-8">
                        <div>
                            <h3 className="text-2xl font-semibold text-slate-900">
                                Thông tin tài khoản
                            </h3>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <Button
                                type="button"
                                variant={isEditing ? "outline" : "default"}
                                onClick={() => (isEditing ? handleCancel() : setIsEditing(true))}
                                className={
                                    isEditing
                                        ? "border-slate-300"
                                        : "border border-primary bg-primary text-white hover:bg-white hover:text-primary"
                                }
                            >
                                {isEditing ? "Hủy" : "Chỉnh sửa"}
                            </Button>

                            {isEditing && (
                                <Button
                                    type="submit"
                                    disabled={isPending}
                                    className="border border-primary bg-primary text-white hover:bg-white hover:text-primary"
                                >
                                    {isPending ? "Đang cập nhật..." : "Lưu thay đổi"}
                                </Button>
                            )}
                        </div>
                    </div>

                    <div className="px-6 py-6 md:px-8">
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <FloatingInput
                                    label="Email"
                                    name="email"
                                    register={register}
                                    isEmailField={true}
                                    emailValue={user?.email || ""}
                                />

                                <FloatingInput
                                    label="Họ và tên"
                                    name="fullName"
                                    disabled={!isEditing}
                                    error={errors.fullName?.message}
                                    register={register}
                                />

                                <FloatingInput
                                    label="Số điện thoại"
                                    name="phone"
                                    disabled={!isEditing}
                                    error={errors.phone?.message}
                                    register={register}
                                />

                                <FloatingInput
                                    label="Ngày sinh (dd-mm-yyyy)"
                                    name="birthday"
                                    disabled={!isEditing}
                                    error={errors.birthday?.message}
                                    register={register}
                                />
                            </div>

                            <FloatingInput
                                label="Địa chỉ"
                                name="address"
                                disabled={!isEditing}
                                error={errors.address?.message}
                                register={register}
                            />
                        </div>
                    </div>
                </section>

                {isAgent && (
                    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <div className="border-b border-slate-200 px-6 py-5 md:px-8">
                            <h3 className="text-2xl font-semibold text-slate-900">
                                Thông tin đại lý
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 gap-4 px-6 py-6 md:grid-cols-2 md:px-8">
                            <DisplayField
                                label="Địa chỉ giao hàng"
                                value={user?.deliveryAddress}
                            />
                            <DisplayField
                                label="Tên người nhận"
                                value={user?.recipientName}
                            />
                            <DisplayField label="Tên công ty" value={user?.companyName} />
                            <DisplayField label="Mã số thuế" value={user?.taxCode} />
                            <DisplayField
                                label="Địa chỉ công ty"
                                value={user?.companyAddress}
                            />
                            <DisplayField
                                label="SĐT công ty"
                                value={user?.companyPhone}
                            />
                            <div className="md:col-span-2">
                                <DisplayField
                                    label="Email công ty"
                                    value={user?.companyEmail}
                                />
                            </div>
                        </div>
                    </section>
                )}
            </form>
        </div>
    );
}

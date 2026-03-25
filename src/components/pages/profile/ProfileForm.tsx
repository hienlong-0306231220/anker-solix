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
          relative rounded-xl border-2 transition-all duration-200
          ${error ? "border-red-400" : "border-gray-200 hover:border-gray-300"}
          ${disabled || isEmailField ? "bg-gray-50" : "bg-white"}
        `}
            >
                {/* Floating Label */}
                <label
                    htmlFor={name}
                    className="absolute left-4 top-2 text-xs text-gray-400 pointer-events-none"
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
            text-gray-900 text-base font-medium
            focus:outline-none
            disabled:cursor-not-allowed disabled:text-gray-500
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
        <div className="relative rounded-xl border-2 border-gray-200 bg-gray-50">
            <label className="absolute left-4 top-2 text-xs text-gray-400">
                {label}
            </label>
            <div className="pt-6 pb-3 px-4 text-gray-600 text-base">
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
        <div className="w-full max-w-6xl mx-auto">
            {/* Card Container */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
                {/* Header Section */}
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-gray-900">
                        Thông tin tài khoản
                    </h2>

                    {/* Edit/Cancel Toggle Button */}
                    <button
                        type="button"
                        onClick={() => (isEditing ? handleCancel() : setIsEditing(true))}
                        className="text-primary hover:text-primary/80 font-medium text-sm transition-colors"
                    >
                        {isEditing ? "Hủy" : "Chỉnh sửa"}
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)}>
                    {/* Basic Fields Grid - 2 columns on desktop */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        {/* Email - Always readonly, uses separate prop */}
                        <FloatingInput
                            label="Email"
                            name="email"
                            register={register}
                            isEmailField={true}
                            emailValue={user?.email || ""}
                        />

                        {/* Full Name - Editable */}
                        <FloatingInput
                            label="Họ và tên"
                            name="fullName"
                            disabled={!isEditing}
                            error={errors.fullName?.message}
                            register={register}
                        />

                        {/* Phone - Editable */}
                        <FloatingInput
                            label="Số điện thoại"
                            name="phone"
                            disabled={!isEditing}
                            error={errors.phone?.message}
                            register={register}
                        />

                        {/* Birthday - Editable, format dd-mm-yyyy */}
                        <FloatingInput
                            label="Ngày sinh (dd-mm-yyyy)"
                            name="birthday"
                            disabled={!isEditing}
                            error={errors.birthday?.message}
                            register={register}
                        />
                    </div>

                    {/* Address - Full width, Editable */}
                    <div className="mb-6">
                        <FloatingInput
                            label="Địa chỉ"
                            name="address"
                            disabled={!isEditing}
                            error={errors.address?.message}
                            register={register}
                        />
                    </div>

                    {/* Agent-specific fields section - Only display, not editable */}
                    {isAgent && (
                        <>
                            {/* Divider */}
                            <div className="border-t border-gray-200 my-6" />

                            {/* Agent Section Header */}
                            <h3 className="text-lg font-medium text-gray-700 mb-4">
                                Thông tin đại lý
                            </h3>

                            {/* Agent Fields Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                        </>
                    )}

                    {/* Submit Button - Only show in edit mode */}
                    {isEditing && (
                        <div className="flex justify-center mt-8">
                            <Button
                                type="submit"
                                disabled={isPending}
                                className="px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-full transition-all duration-200 shadow-md hover:shadow-lg"
                            >
                                {isPending ? "Đang cập nhật..." : "Cập nhật"}
                            </Button>
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
}

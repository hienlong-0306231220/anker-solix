import { z } from "zod";

// Regex patterns for validation
const PHONE_REGEX = /^[0-9]{10,11}$/;
const USERNAME_REGEX = /^[a-zA-Z0-9_]{3,20}$/;

export const registerSchema = z
    .object({
        // Register flow now only supports personal account type
        type: z
            .string()
            .default("visitor")
            .refine((val) => val === "visitor", {
                message: "Loại tài khoản không hợp lệ",
            }),

        // Common required fields
        email: z.string().min(1, "Email là bắt buộc").email("Email không hợp lệ"),
        username: z
            .string()
            .min(3, "Tên đăng nhập phải có ít nhất 3 ký tự")
            .max(20, "Tên đăng nhập tối đa 20 ký tự")
            .regex(USERNAME_REGEX, "Tên đăng nhập chỉ được chứa chữ cái, số và dấu gạch dưới"),
        fullName: z.string().min(1, "Họ và tên là bắt buộc"),
        password: z
            .string()
            .min(8, "Mật khẩu phải có ít nhất 8 ký tự")
            .max(50, "Mật khẩu tối đa 50 ký tự"),
        password_confirmation: z.string().min(1, "Xác nhận mật khẩu là bắt buộc"),
        phone: z
            .string()
            .min(1, "Số điện thoại là bắt buộc")
            .regex(PHONE_REGEX, "Số điện thoại phải có 10-11 chữ số"),
        address: z.string().min(1, "Địa chỉ là bắt buộc"),
        brand: z.string().optional(),
        birthday: z.coerce.date({ message: "Ngày sinh không hợp lệ" }),
        provider: z.string().default("credentials"),
    })
    .superRefine((data, ctx) => {
        // Password confirmation check
        if (data.password !== data.password_confirmation) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "Mật khẩu xác nhận không khớp",
                path: ["password_confirmation"],
            });
        }
    });

export type RegisterFormValues = z.infer<typeof registerSchema>;

/**
 * Schema for profile update form validation
 * - Used for both agent and visitor user types
 * - Email is readonly so not included in validation
 * - Birthday format: dd/mm/yyyy
 */
export const profileUpdateSchema = z.object({
    fullName: z.string().min(1, "Họ và tên là bắt buộc"),
    phone: z
        .string()
        .min(1, "Số điện thoại là bắt buộc")
        .regex(PHONE_REGEX, "Số điện thoại phải có 10-11 chữ số"),
    birthday: z.string().min(1, "Ngày sinh là bắt buộc"), // Format: dd/mm/yyyy
    address: z.string().min(1, "Địa chỉ là bắt buộc"),
});

export type ProfileUpdateFormValues = z.infer<typeof profileUpdateSchema>;

/**
 * Schema for change password form validation
 */
export const changePasswordSchema = z
    .object({
        currentPassword: z
            .string()
            .min(1, "Mật khẩu hiện tại là bắt buộc"),
        newPassword: z
            .string()
            .min(8, "Mật khẩu mới phải có ít nhất 8 ký tự")
            .max(50, "Mật khẩu tối đa 50 ký tự"),
        confirmPassword: z.string().min(1, "Xác nhận mật khẩu là bắt buộc"),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
        message: "Mật khẩu xác nhận không khớp",
        path: ["confirmPassword"],
    })
    .refine((data) => data.currentPassword !== data.newPassword, {
        message: "Mật khẩu mới phải khác mật khẩu hiện tại",
        path: ["newPassword"],
    });

export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>;

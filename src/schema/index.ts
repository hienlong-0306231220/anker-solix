import { z } from "zod";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const fileRequired = (label: string) =>
  z
    .any()
    .refine(
      (files) =>
        typeof FileList !== "undefined" &&
        files instanceof FileList &&
        files.length > 0,
      {
        message: `${label} là bắt buộc.`,
      }
    )
    .refine((files) => !files || files.length === 1, {
      message: `${label} chỉ được chọn 1 file.`,
    })
    .refine(
      (files) => {
        if (!files || files.length === 0) return true;
        const file = files[0];
        return file.size <= MAX_FILE_SIZE;
      },
      {
        message: `${label} tối đa 5MB.`,
      }
    )
    .refine(
      (files) => {
        if (!files || files.length === 0) return true;
        const file = files[0];
        return isAcceptedType(file);
      },
      {
        message: `${label} chỉ chấp nhận PDF/DOC/DOCX.`,
      }
    );


export const loginSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, { message: "Vui lòng nhập email hoặc tên đăng nhập hợp lệ." }),
  password: z.string().min(8, { message: "Mật khẩu cần tối thiểu 8 ký tự." }),
});

export const warrantySchema = z.object({
  serial: z
    .string()
    .trim()
    .toUpperCase()
    .min(6, { message: "Số serial phải có ít nhất 6 ký tự." })
    .max(30, { message: "Số serial không được vượt quá 30 ký tự." })
    .regex(/^[A-Z0-9]+$/, {
      message: "Số serial chỉ được chứa chữ cái (A-Z) và số (0-9).",
    }),
});

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "Vui lòng nhập họ và tên." })
    .max(100, { message: "Họ và tên không được vượt quá 100 ký tự." }),
  email: z
    .string()
    .trim()
    .min(1, { message: "Vui lòng nhập email." })
    .email({ message: "Email không hợp lệ." }),
  phone: z
    .string()
    .trim()
    .min(1, { message: "Vui lòng nhập số điện thoại." })
    .regex(/^(0|\+84)[1-9][0-9]{8,9}$/, {
      message: "Số điện thoại không hợp lệ.",
    }),
  message: z
    .string()
    .trim()
    .min(1, { message: "Vui lòng nhập nội dung tin nhắn." })
    .max(255, { message: "Nội dung tin nhắn không được vượt quá 255 ký tự." }),
});



const ACCEPTED_MIME_TYPES = [
  "application/pdf",
  "application/msword", // .doc
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document", // .docx
] as const;

const ACCEPTED_EXTS = [".pdf", ".doc", ".docx"] as const;

const hasAcceptedExt = (file: File) => {
  const name = file.name.toLowerCase();
  return ACCEPTED_EXTS.some((ext) => name.endsWith(ext));
};

const isAcceptedType = (file: File) => {
  // Một số trường hợp file.type có thể rỗng => fallback theo extension
  if (!file.type) return hasAcceptedExt(file);
  return (ACCEPTED_MIME_TYPES as readonly string[]).includes(file.type);
};


export const applyJobForm = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "Vui lòng nhập họ và tên." })
    .max(100, { message: "Họ và tên không được vượt quá 100 ký tự." }),

  email: z
    .string()
    .trim()
    .min(1, { message: "Vui lòng nhập email." })
    .email({ message: "Email không hợp lệ." }),

  phone: z
    .string()
    .trim()
    .min(1, { message: "Vui lòng nhập số điện thoại." })
    .regex(/^(0|\+84)[1-9][0-9]{8,9}$/, {
      message: "Số điện thoại không hợp lệ.",
    }),

  message: z
    .string()
    .trim()
    .min(1, { message: "Lời nhắn là bắt buộc." })
    .max(255, { message: "Lời nhắn không được vượt quá 255 ký tự." }),

  cvFile: fileRequired("CV/Resume"),
  applyInfoFile: fileRequired("Phiếu thông tin ứng viên"),
});

export type ApplyJobFormValues = z.infer<typeof applyJobForm>;



export const paySchema = z.object({
  brand: z.string(),
  fullName: z.string().min(1, "Họ và tên là bắt buộc"),
  email: z.string().email("Email không hợp lệ").min(1, "Email là bắt buộc"),
  phone: z
    .string()
    .min(1, "Số điện thoại là bắt buộc")
    .regex(/^(0|\+84)[1-9][0-9]{8,9}$/, "Số điện thoại không hợp lệ"),
  shippingAddress: z.string().min(1, "Địa chỉ giao hàng là bắt buộc"),

  deliveryMethod: z.string(),

  // Phương thức thanh toán: "cod" (tiền mặt khi nhận hàng) hoặc "bank_qr" (thanh toán qua QR code ngân hàng)
  paymentMethod: z.string().min(1, "Vui lòng chọn phương thức thanh toán"),


  note: z.string().optional(),
});

export type PayFormValues = z.infer<typeof paySchema>;
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForgotPassword } from "@/features/auth.feature";

const forgotPasswordSchema = z.object({
    email: z.string().email("Email không hợp lệ"),
});

type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

interface ForgotPasswordModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function ForgotPasswordModal({ isOpen, onClose }: ForgotPasswordModalProps) {
    const { mutate, isPending } = useForgotPassword();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isValid },
    } = useForm<ForgotPasswordValues>({
        resolver: zodResolver(forgotPasswordSchema),
        mode: "onChange",
        defaultValues: {
            email: "",
        },
    });

    const onSubmit = (values: ForgotPasswordValues) => {
        mutate(values.email, {
            onSuccess: () => {
                reset();
                onClose();
            },
        });
    };

    const handleClose = () => {
        reset();
        onClose();
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
            <DialogContent className="sm:max-w-[425px] p-0 overflow-hidden bg-white gap-0 top-[20%] translate-y-0 sm:top-[50%] sm:translate-y-[-50%]">
                <DialogHeader className="p-6 pb-2">
                    <div className="flex items-center justify-between">
                        <DialogTitle className="text-xl font-bold">Quên mật khẩu</DialogTitle>
                    </div>
                    <DialogDescription className="text-sm text-text_primary mt-2">
                        Nhập email của bạn để nhận link khôi phục mật khẩu
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="px-6 py-2">
                        <Input
                            id="email"
                            placeholder="Email"
                            {...register("email")}
                            className={`w-full ${errors.email ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                        />
                        {errors.email && (
                            <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
                        )}
                    </div>

                    <DialogFooter className="px-6 pb-6 sm:justify-between gap-3">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleClose}
                            className="w-full text-blue-600 border-blue-600 hover:bg-blue-50 font-semibold"
                        >
                            Hủy
                        </Button>
                        <Button
                            type="submit"
                            disabled={isPending || !isValid}
                            className="w-full bg-primary hover:bg-primary/80 text-white font-semibold"
                        >
                            {isPending ? "Đang gửi..." : "Gửi email"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

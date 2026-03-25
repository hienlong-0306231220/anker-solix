import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Upload, X, FileText } from "lucide-react";
import { toast } from "sonner";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { applyJobForm, ApplyJobFormValues } from "@/schema";

import { usePostApplyRecruit } from "@/features/recruit.feature";

interface RecruitApplyModalProps {
    isOpen: boolean;
    onClose: () => void;
    recruitTitle: string;
    recruitId: number;
}

export default function RecruitApplyModal({
    isOpen,
    onClose,
    recruitTitle,
    recruitId,
}: RecruitApplyModalProps) {
    const { mutate: applyRecruit, isPending } = usePostApplyRecruit();

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        reset,
        formState: { errors, isValid, isSubmitting },
    } = useForm<ApplyJobFormValues>({
        resolver: zodResolver(applyJobForm),
        mode: "onChange",
    });

    // Watch files to display name
    const cvFile = watch("cvFile");
    const applyInfoFile = watch("applyInfoFile");

    useEffect(() => {
        if (!isOpen) {
            reset();
        }
    }, [isOpen, reset]);

    const onSubmit = (data: ApplyJobFormValues) => {
        const payload = {
            recruitmentId: recruitId,
            fullName: data.name,
            email: data.email,
            numberPhone: data.phone,
            description: data.message,
            cv: (data.cvFile as unknown as FileList)[0],
            information: (data.applyInfoFile as unknown as FileList)[0],
        };

        applyRecruit(payload, {
            onSuccess: () => {
                toast.success("Gửi đơn ứng tuyển thành công!", {
                    description: "Hệ thống đã nhận CV và phiếu thông tin. Chúng tôi sẽ liên hệ qua email/số điện thoại trong thời gian sớm nhất.",
                });
                onClose();
            },
            onError: (error: any) => {
                toast.error(error.message || "Có lỗi xảy ra, vui lòng thử lại.");
            }
        });
    };

    const handleFileDrop = (
        e: React.DragEvent<HTMLDivElement>,
        fieldName: "cvFile" | "applyInfoFile"
    ) => {
        e.preventDefault();
        e.stopPropagation();

        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            setValue(fieldName, e.dataTransfer.files, { shouldValidate: true });
        }
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const renderFileUploader = (
        label: string,
        fieldName: "cvFile" | "applyInfoFile",
        fileList: FileList | undefined
    ) => {
        const file = fileList?.[0];
        const error = errors[fieldName]?.message as string | undefined;

        return (
            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                    {error ? <span className="text-red-500">{error}</span> : <span>{label} <span className="text-red-500">*</span></span>}
                </label>

                <div
                    className={`relative border-2 border-dashed rounded-lg p-6 text-center transition-colors ${error ? "border-red-500 bg-red-50" : "border-gray-300 hover:border-primary/50"
                        }`}
                    onDrop={(e) => handleFileDrop(e, fieldName)}
                    onDragOver={handleDragOver}
                >
                    <input
                        type="file"
                        id={fieldName}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => {
                            if (e.target.files && e.target.files.length > 0) {
                                setValue(fieldName, e.target.files, { shouldValidate: true });
                            }
                        }}
                    />

                    <div className="flex flex-col items-center justify-center gap-2 pointer-events-none">
                        {file ? (
                            <>
                                <FileText className="text-primary w-8 h-8" />
                                <span className="text-sm font-medium text-gray-900 line-clamp-1">{file.name}</span>
                                <span className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                            </>
                        ) : (
                            <>
                                <Upload className="text-gray-400 w-8 h-8" />
                                <p className="text-sm text-blue-600 font-medium">
                                    Nhấp để chọn file <span className="text-gray-500 font-normal">hoặc kéo thả vào đây</span>
                                </p>
                                <p className="text-xs text-gray-400">Chấp nhận PDF, DOC, DOCX (tối đa 5MB)</p>
                            </>
                        )}
                    </div>
                </div>
            </div>
        );
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto sm:max-h-[85vh] p-0 gap-0 bg-white sm:rounded-xl">
                <DialogHeader className="p-4 border-b sticky top-0 bg-white z-10 text-left flex flex-row items-center justify-between">
                    <DialogTitle className="text-xl font-bold text-gray-900">
                        Ứng tuyển vị trí: {recruitTitle}
                    </DialogTitle>
                    <DialogClose className="rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground p-1">
                        <X className="h-5 w-5" />
                        <span className="sr-only">Close</span>
                    </DialogClose>
                </DialogHeader>

                <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
                    <div className="space-y-2">
                        <p className="text-gray-600">Vui lòng điền đầy đủ thông tin để chúng tôi có thể liên hệ với bạn.</p>
                    </div>

                    <div className="space-y-4">
                        <div className="space-y-1">
                            <Input
                                placeholder="Họ và tên *"
                                className={errors.name ? "border-red-500 focus-visible:ring-red-200" : ""}
                                {...register("name")}
                            />
                            {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
                        </div>

                        <div className="space-y-1">
                            <Input
                                placeholder="Email *"
                                className={errors.email ? "border-red-500 focus-visible:ring-red-200" : ""}
                                {...register("email")}
                            />
                            {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
                        </div>

                        <div className="space-y-1">
                            <Input
                                placeholder="Số điện thoại *"
                                className={errors.phone ? "border-red-500 focus-visible:ring-red-200" : ""}
                                {...register("phone")}
                            />
                            {errors.phone && <p className="text-xs text-red-500">{errors.phone.message}</p>}
                        </div>

                        <div className="space-y-1">
                            <Textarea
                                placeholder="Lời nhắn *"
                                className={`min-h-[120px] resize-none ${errors.message ? "border-red-500 focus-visible:ring-red-200" : ""}`}
                                {...register("message")}
                            />
                            {errors.message && (<>
                                <p className="text-xs text-red-500 mt-1">{errors.message.message}</p>
                            </>)}
                        </div>
                    </div>

                    <div className="space-y-6 pt-2">
                        {renderFileUploader("CV/Resume", "cvFile", cvFile as unknown as FileList)}
                        {renderFileUploader("Phiếu thông tin ứng viên", "applyInfoFile", applyInfoFile as unknown as FileList)}
                    </div>

                    <div className="pt-4">
                        <Button
                            type="submit"
                            disabled={!isValid || isPending}
                            className="w-full h-12 text-base font-bold bg-primary border border-primary hover:bg-transparent hover:text-primary text-white"
                        >
                            {isPending ? "Đang gửi..." : "Gửi đơn ứng tuyển"}
                        </Button>
                        <p className="text-center text-xs text-gray-500 mt-4">
                            Bằng việc gửi đơn ứng tuyển, bạn đồng ý với <a href="#" className="text-blue-600 hover:underline">chính sách bảo mật</a> của chúng tôi.
                        </p>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}

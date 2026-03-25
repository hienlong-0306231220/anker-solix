import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RotateCcw, CheckCircle2, AlertCircle } from "lucide-react";
import { warrantySchema } from "@/schema";
import { useCheckWarranty } from "@/features/warranty.feature";
import { ICheckWarranty } from "@/interfaces/model/ICheckWarranty.interface";

type WarrantyFormValues = z.infer<typeof warrantySchema>;

const CheckWarranty = () => {
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "not-found">("idle");
    const [result, setResult] = useState<ICheckWarranty | null>(null);

    const { mutateAsync: checkWarranty } = useCheckWarranty();

    const {
        register,
        handleSubmit,
        formState: { errors, isValid },
        reset,
        watch,
    } = useForm<WarrantyFormValues>({
        mode: "onChange",
        resolver: zodResolver(warrantySchema),
        defaultValues: { serial: "" },
    });

    const serialValue = watch("serial");

    const onSubmit = async (values: WarrantyFormValues) => {
        setStatus("loading");
        setResult(null);

        try {
            const response = await checkWarranty({ serialNumber: values.serial });
            if (response.data) {
                setResult(response.data);
                setStatus("success");
            } else {
                setStatus("not-found");
            }
        } catch {
            setStatus("not-found");
        }
    };

    const handleReset = () => {
        setStatus("idle");
        setResult(null);
        reset();
    };

    return (
        <div className="container mx-auto px-4 py-12 min-h-[60vh] max-w-7xl flex flex-col items-center">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-4xl"
            >
                <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center md:text-left">
                    Kiểm tra bảo hành
                </h1>

                <div className="bg-white rounded-lg shadow-sm border p-6 md:p-10 mb-8">
                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col items-center max-w-2xl mx-auto space-y-6">
                        <div className="w-full">
                            <label className="block text-sm font-bold text-gray-700 mb-2 text-start">
                                Nhập số serial<span className="text-red-500">(*)</span>
                            </label>
                            <div className="relative">
                                <Input
                                    {...register("serial")}
                                    placeholder="Nhập số serial"
                                    className="w-full h-12 text-lg px-4"
                                    aria-invalid={!!errors.serial}
                                />
                            </div>
                            {errors.serial?.message && (
                                <p className="text-sm text-red-500 mt-2">{errors.serial.message}</p>
                            )}
                            <p className="text-red-500 text-sm mt-2 text-center font-medium">
                                (*): là thông tin bắt buộc
                            </p>
                        </div>

                        <Button
                            type="submit"
                            disabled={!serialValue || !isValid || status === "loading"}
                            className="bg-primary border-primary border hover:bg-white hover:text-primary hover:border-primary text-white min-w-[200px] h-12 text-lg font-semibold transition-all duration-300 shadow-md hover:shadow-lg disabled:opacity-70"
                        >
                            {status === "loading" ? (
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                >
                                    <RotateCcw className="w-6 h-6" />
                                </motion.div>
                            ) : (
                                <>
                                    KIỂM TRA
                                </>
                            )}
                        </Button>
                    </form>
                </div>

                <AnimatePresence mode="wait">
                    {status === "success" && result && (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                            className="space-y-6"
                        >
                            <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg flex items-start gap-3">
                                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                                <p className="text-primary font-medium text-lg leading-relaxed">
                                    Cảm ơn bạn đã sử dụng sản phẩm Chính hãng do KẾT NỐI THÔNG MINH (Smart Connection) phân phối.
                                </p>
                            </div>

                            <div className="overflow-hidden rounded-lg border border-gray-200 shadow-sm">
                                <table className="w-full text-left border-collapse">
                                    <tbody>
                                        <tr className="bg-gray-50 border-b border-gray-200">
                                            <th className="py-4 px-6 font-semibold text-gray-700 w-1/3 text-base">Tên sản phẩm</th>
                                            <td className="py-4 px-6 text-gray-900 font-medium text-lg uppercase bg-white">
                                                {result.productName}
                                            </td>
                                        </tr>
                                        <tr className="bg-gray-50 border-b border-gray-200">
                                            <th className="py-4 px-6 font-semibold text-gray-700 text-base">Số serial</th>
                                            <td className="py-4 px-6 text-gray-600 font-medium text-lg bg-white">
                                                {result.serialNumber}
                                            </td>
                                        </tr>
                                        <tr className="bg-gray-50 border-b border-gray-200">
                                            <th className="py-4 px-6 font-semibold text-gray-700 text-base">Ngày bắt đầu</th>
                                            <td className="py-4 px-6 text-gray-600 font-medium text-lg bg-white">
                                                {result.startDate}
                                            </td>
                                        </tr>
                                        <tr className="bg-gray-50 border-b border-gray-200">
                                            <th className="py-4 px-6 font-semibold text-gray-700 text-base">Hạn bảo hành</th>
                                            <td className="py-4 px-6 text-gray-900 font-bold text-lg bg-white">
                                                {result.expirationDate}
                                            </td>
                                        </tr>
                                        <tr className="bg-gray-50 border-b border-gray-200">
                                            <th className="py-4 px-6 font-semibold text-gray-700 text-base">Trạng thái</th>
                                            <td className="py-4 px-6 bg-white">
                                                <span className={`font-bold text-lg ${result.type === "Còn hạn" ? "text-green-600" : "text-red-600"}`}>
                                                    {result.type}
                                                </span>
                                                {result.type === "Còn hạn" && result.daysRemaining > 0 && (
                                                    <span className="text-gray-500 ml-2">
                                                        (còn {result.daysRemaining} ngày)
                                                    </span>
                                                )}
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </motion.div>
                    )}

                    {status === "not-found" && (
                        <motion.div
                            key="not-found"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.3 }}
                            className="bg-red-50 border border-red-100 rounded-lg p-6 md:p-8 text-center space-y-4"
                        >
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mb-2">
                                <AlertCircle className="w-8 h-8 text-red-600" />
                            </div>
                            <h3 className="text-xl font-bold text-red-700">Không tìm thấy thông tin sản phẩm</h3>
                            <div className="text-gray-700 space-y-2 max-w-3xl mx-auto text-lg leading-relaxed">
                                <p>
                                    Sản phẩm bạn đang tra cứu không do <span className="font-bold">KẾT NỐI THÔNG MINH (Smart Connection)</span> phân phối.
                                </p>
                                <p>
                                    Hãy sử dụng hàng chính hãng để được đảm bảo quyền lợi tốt nhất.
                                </p>
                                <p className="font-medium">
                                    Có thể bạn nhập chưa chính xác, vui lòng nhập lại số serial để kiểm tra.
                                </p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
};

export default CheckWarranty;
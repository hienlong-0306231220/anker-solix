import { motion } from "framer-motion";

const PageLoader = () => {
    return (
        <div
            className="min-h-screen relative overflow-hidden flex items-center justify-center"
            style={{
                background:
                    "linear-gradient(135deg, #f8fafc 0%, #e0f2fe 50%, #f0f9ff 100%)",
            }}
        >
            {/* Nền gradient overlay */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "linear-gradient(135deg, rgba(58, 133, 201, 0.08) 0%, rgba(147, 197, 253, 0.12) 50%, rgba(186, 230, 253, 0.08) 100%)",
                }}
            />

            {/* Particles nền */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(18)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-2 h-2 rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            background:
                                "radial-gradient(circle at 30% 30%, #3a85c9, #5da3db 60%)",
                            boxShadow: "0 0 12px 2px rgba(58, 133, 201, 0.15)",
                        }}
                        animate={{
                            x: [0, Math.random() * 100 - 50],
                            y: [0, Math.random() * 100 - 50],
                            opacity: [0.2, 0.6, 0.2],
                            scale: [1, 1.2, 1],
                        }}
                        transition={{
                            duration: 3 + Math.random() * 2,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                        }}
                    />
                ))}
            </div>

            {/* Nội dung chính */}
            <div className="relative z-10 flex flex-col items-center justify-center">
                {/* Spinner chính */}
                <motion.div className="relative mb-8">
                    {/* Vòng tròn ngoài */}
                    <motion.div
                        className="w-24 h-24 rounded-full"
                        style={{
                            border: "4px solid rgba(58, 133, 201, 0.15)",
                            borderTopColor: "#3a85c9",
                        }}
                        animate={{ rotate: 360 }}
                        transition={{
                            duration: 1.2,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                    />

                    {/* Vòng tròn giữa */}
                    <motion.div
                        className="absolute inset-2 rounded-full"
                        style={{
                            border: "3px solid rgba(93, 163, 219, 0.2)",
                            borderBottomColor: "#5da3db",
                        }}
                        animate={{ rotate: -360 }}
                        transition={{
                            duration: 1.8,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                    />

                    {/* Chấm trung tâm */}
                    <motion.div
                        className="absolute inset-0 flex items-center justify-center"
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.6, 1, 0.6],
                        }}
                        transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        <div
                            className="w-6 h-6 rounded-full"
                            style={{
                                background:
                                    "radial-gradient(circle at 30% 30%, #3a85c9, #5da3db)",
                                boxShadow: "0 0 20px rgba(58, 133, 201, 0.5)",
                            }}
                        />
                    </motion.div>
                </motion.div>

                {/* Text loading */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="text-center"
                >
                    <motion.h2
                        className="font-bold mb-2"
                        style={{
                            color: "#1e293b",
                            fontSize: "clamp(20px, 3vw, 28px)",
                        }}
                        animate={{ opacity: [0.7, 1, 0.7] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        Đang tải...
                    </motion.h2>

                    <p
                        className="text-base"
                        style={{
                            color: "#64748b",
                        }}
                    >
                        Vui lòng chờ trong giây lát
                    </p>
                </motion.div>

                {/* Thanh tiến trình */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    className="mt-8 w-64 h-1.5 rounded-full overflow-hidden"
                    style={{
                        background: "rgba(58, 133, 201, 0.15)",
                    }}
                >
                    <motion.div
                        className="h-full rounded-full"
                        style={{
                            background:
                                "linear-gradient(90deg, #3a85c9 0%, #5da3db 50%, #7dd3fc 100%)",
                            boxShadow: "0 0 12px rgba(58, 133, 201, 0.4)",
                        }}
                        animate={{
                            x: ["-100%", "100%"],
                        }}
                        transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                </motion.div>

                {/* Dots animation */}
                <div className="flex gap-2 mt-6">
                    {[0, 1, 2].map((i) => (
                        <motion.div
                            key={i}
                            className="w-2.5 h-2.5 rounded-full"
                            style={{
                                background: "#3a85c9",
                            }}
                            animate={{
                                scale: [1, 1.4, 1],
                                opacity: [0.5, 1, 0.5],
                            }}
                            transition={{
                                duration: 1,
                                repeat: Infinity,
                                delay: i * 0.2,
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Hình khối trang trí */}
            <motion.div
                className="absolute top-20 left-10 w-20 h-20 rounded-full"
                style={{
                    border: "2px solid rgba(58, 133, 201, 0.2)",
                    background:
                        "radial-gradient(circle at 60% 40%, rgba(147, 197, 253, 0.25), transparent 70%)",
                }}
                animate={{ rotate: 360, scale: [1, 1.15, 1] }}
                transition={{
                    rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                    scale: { duration: 3.2, repeat: Infinity },
                }}
            />

            <motion.div
                className="absolute bottom-20 right-10 w-16 h-16 rounded-lg"
                style={{
                    background: "rgba(58, 133, 201, 0.15)",
                }}
                animate={{ rotate: [0, 180, 360], y: [0, -16, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            />

            <motion.div
                className="absolute top-1/3 right-20 w-12 h-12 rounded-md"
                style={{
                    border: "2px solid rgba(125, 211, 252, 0.4)",
                }}
                animate={{ rotate: -360, x: [0, 10, 0] }}
                transition={{
                    rotate: { duration: 7, repeat: Infinity, ease: "linear" },
                    x: { duration: 2.2, repeat: Infinity },
                }}
            />

            {/* Vòng tròn lớn mờ */}
            <motion.div
                className="absolute top-1/2 left-1/2 w-96 h-96 rounded-full pointer-events-none"
                style={{
                    background:
                        "radial-gradient(circle, rgba(58, 133, 201, 0.08) 0%, transparent 70%)",
                    transform: "translate(-50%, -50%)",
                }}
                animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />
        </div>
    );
};

export default PageLoader;
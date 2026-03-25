import React from "react";
import { motion } from "framer-motion";
import { Home, RefreshCw, AlertCircle } from "lucide-react";

type State = { hasError: boolean; error?: unknown };

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: unknown) {
    return { hasError: true, error };
  }

  componentDidCatch(error: unknown) {
    console.error("UI Crash:", error);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div
        className="min-h-screen relative overflow-hidden flex items-center justify-center p-4"
        style={{
          background: "linear-gradient(135deg, #f8fafc 0%, #e0f2fe 50%, #f0f9ff 100%)",
        }}
      >
        {/* Nền gradient theo màu chủ đạo #3a85c9 */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(58, 133, 201, 0.08) 0%, rgba(147, 197, 253, 0.12) 50%, rgba(186, 230, 253, 0.08) 100%)",
          }}
        />

        {/* Particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(22)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                background: "radial-gradient(circle at 30% 30%, #3a85c9, #5da3db 60%)",
                boxShadow: "0 0 12px 2px rgba(58, 133, 201, 0.15)",
              }}
              animate={{
                x: [0, Math.random() * 120 - 60],
                y: [0, Math.random() * 120 - 60],
                opacity: [0.3, 0.7, 0.3],
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          {/* Icon */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="mb-8"
          >
            <motion.div
              animate={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex"
            >
              <AlertCircle className="w-20 h-20 mx-auto" style={{ color: "#3a85c9" }} />
            </motion.div>
          </motion.div>

          {/* Nội dung */}
          <motion.div
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mb-10"
          >
            <h2
              className="font-bold mb-3"
              style={{ color: "#1e293b", fontSize: "clamp(24px, 4vw, 44px)" }}
            >
              Đã có lỗi xảy ra
            </h2>

            <motion.p
              className="mb-2"
              style={{ color: "#475569", fontSize: "clamp(16px, 2.2vw, 20px)" }}
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2.4, repeat: Infinity }}
            >
              Trang bị lỗi khi render. Bạn có thể tải lại hoặc quay về trang chủ.
            </motion.p>

            <p className="text-base" style={{ color: "#64748b" }}>
              Nếu lỗi vẫn tiếp diễn, vui lòng liên hệ bộ phận hỗ trợ
            </p>
          </motion.div>

          {/* Hành động */}
          <motion.div
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 sm:px-8 py-3 rounded-full font-semibold transition-all flex items-center gap-2"
              style={{
                color: "white",
                background: "linear-gradient(90deg, #3a85c9 0%, #5da3db 100%)",
                boxShadow: "0 10px 28px rgba(58, 133, 201, 0.3)",
              }}
              onClick={() => window.location.reload()}
              type="button"
            >
              <RefreshCw className="w-5 h-5" />
              Tải lại trang
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="/"
              className="px-6 sm:px-8 py-3 rounded-full font-semibold transition-all flex items-center gap-2"
              style={{
                color: "#1e293b",
                background: "rgba(255, 255, 255, 0.9)",
                border: "1px solid rgba(148, 163, 184, 0.3)",
                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
                textDecoration: "none",
              }}
              onClick={() => this.setState({ hasError: false, error: undefined })}
            >
              <Home className="w-5 h-5" />
              Về trang chủ
            </motion.a>
          </motion.div>
        </div>

        {/* Trang trí */}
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
          style={{ background: "rgba(58, 133, 201, 0.15)" }}
          animate={{ rotate: [0, 180, 360], y: [0, -16, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute top-1/3 right-20 w-12 h-12 rounded-md"
          style={{ border: "2px solid rgba(125, 211, 252, 0.4)" }}
          animate={{ rotate: -360, x: [0, 10, 0] }}
          transition={{
            rotate: { duration: 7, repeat: Infinity, ease: "linear" },
            x: { duration: 2.2, repeat: Infinity },
          }}
        />
      </div>
    );
  }
}

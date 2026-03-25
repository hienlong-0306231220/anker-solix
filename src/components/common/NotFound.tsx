import { motion } from "framer-motion";
import {
  Home,
  Search,
  MessageCircle,
  Users,
  ArrowLeft,
  WifiOff,
  LifeBuoy,
  Lock,
  ShieldAlert,
  ServerCrash,
  AlertCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

interface NotFoundProps {
  code?: number;
  message?: string;
}

const errorConfigs = {
  401: {
    icon: Lock,
    title: "Yêu cầu đăng nhập",
    description: "Bạn cần đăng nhập để xem nội dung này",
    defaultMessage: "Vui lòng đăng nhập để tiếp tục",
    actionText: "Đăng nhập ngay",
    actionHref: "/dang-nhap",
  },
  403: {
    icon: ShieldAlert,
    title: "Không có quyền truy cập",
    description: "Bạn không có quyền xem nội dung này",
    defaultMessage:
      "Liên kết có thể bị hạn chế hoặc bạn không có quyền truy cập",
    actionText: "Về trang chủ",
    actionHref: "/",
  },
  404: {
    icon: WifiOff,
    title: "Trang không tồn tại",
    description: "Oops! Trang bạn tìm không tồn tại",
    defaultMessage:
      "Liên kết có thể đã bị đổi, gỡ bỏ hoặc bạn không có quyền truy cập",
    actionText: "Về trang chủ",
    actionHref: "/",
  },
  500: {
    icon: ServerCrash,
    title: "Lỗi hệ thống",
    description: "Đã có lỗi xảy ra",
    defaultMessage: "Hệ thống đang gặp sự cố, vui lòng thử lại sau",
    actionText: "Thử lại",
    actionHref: "/",
  },
};

const defaultErrorConfig = {
  icon: AlertCircle,
  title: "Đã có lỗi xảy ra",
  description: "Không thể xử lý yêu cầu của bạn",
  defaultMessage: "Vui lòng thử lại sau hoặc liên hệ với bộ phận hỗ trợ",
  actionText: "Về trang chủ",
  actionHref: "/",
};

const NotFound = ({ code = 404, message }: NotFoundProps) => {
  const config =
    errorConfigs[code as keyof typeof errorConfigs] || defaultErrorConfig;
  const Icon = config.icon;

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4"
      style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #e0f2fe 50%, #f0f9ff 100%)' }}>

      {/* Nền gradient theo màu chủ đạo #3a85c9 */}
      <div className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(58, 133, 201, 0.08) 0%, rgba(147, 197, 253, 0.12) 50%, rgba(186, 230, 253, 0.08) 100%)'
        }} />

      {/* Hạt động / particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(22)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: 'radial-gradient(circle at 30% 30%, #3a85c9, #5da3db 60%)',
              boxShadow: '0 0 12px 2px rgba(58, 133, 201, 0.15)',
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
        {/* Icon động */}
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
            <Icon className="w-20 h-20 mx-auto" style={{ color: '#3a85c9' }} />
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
            style={{
              color: '#1e293b',
              fontSize: "clamp(24px, 4vw, 44px)",
            }}
          >
            {config.description}
          </h2>

          <motion.p
            className="mb-2"
            style={{
              color: '#475569',
              fontSize: "clamp(16px, 2.2vw, 20px)",
            }}
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2.4, repeat: Infinity }}
          >
            Đây là cổng thông tin nội bộ: tin tức, thảo luận, và quy định/chính
            sách dành cho nhân viên.
          </motion.p>

          <p className="text-base" style={{ color: '#64748b' }}>
            {message || config.defaultMessage}
          </p>
        </motion.div>

        {/* Nhóm icon "mạng xã hội nội bộ" */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex justify-center gap-6 sm:gap-8 mb-12"
        >
          {[
            { icon: MessageCircle, title: "Thảo luận" },
            { icon: Users, title: "Phòng ban" },
            { icon: Search, title: "Tìm bài viết" },
            { icon: Home, title: "Trang chủ" },
          ].map(({ icon: Icon, title }, idx) => (
            <motion.div
              key={title}
              initial={{ scale: 0, rotate: 180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                delay: 0.7 + idx * 0.12,
                type: "spring",
                stiffness: 220,
                damping: 12,
              }}
              whileHover={{
                scale: 1.1,
                rotate: 8,
                transition: { duration: 0.15 },
              }}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full cursor-default flex items-center justify-center transition-all"
              style={{
                border: '2px solid rgba(58, 133, 201, 0.25)',
                background: 'rgba(255, 255, 255, 0.7)',
                backdropFilter: 'blur(8px)',
                boxShadow: '0 4px 12px rgba(58, 133, 201, 0.08)',
              }}
              title={title}
            >
              <Icon className="w-7 h-7 sm:w-8 sm:h-8" style={{ color: '#3a85c9' }} />
            </motion.div>
          ))}
        </motion.div>

        {/* Hành động */}
        <motion.div
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link to={config.actionHref} className="group">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 sm:px-8 py-3 rounded-full font-semibold transition-all flex items-center gap-2"
              style={{
                color: 'white',
                background: 'linear-gradient(90deg, #3a85c9 0%, #5da3db 100%)',
                boxShadow: '0 10px 28px rgba(58, 133, 201, 0.3)',
              }}
            >
              {code === 401 ? (
                <Lock className="w-5 h-5" />
              ) : (
                <Home className="w-5 h-5" />
              )}
              {config.actionText}
            </motion.button>
          </Link>

          {code !== 401 && (
            <button
              onClick={() =>
                typeof window !== "undefined" ? window.history.back() : null
              }
              className="px-6 sm:px-8 py-3 rounded-full font-semibold transition-all flex items-center gap-2"
              style={{
                color: '#1e293b',
                background: 'rgba(255, 255, 255, 0.9)',
                border: '1px solid rgba(148, 163, 184, 0.3)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
              }}
            >
              <ArrowLeft className="w-5 h-5" />
              Quay lại
            </button>
          )}

          <Link to="/gop-y-va-de-xuat" className="group">
            <button
              className="px-6 sm:px-8 py-3 rounded-full font-semibold transition-all flex items-center gap-2"
              style={{
                color: '#3a85c9',
                background: 'linear-gradient(90deg, rgba(240, 249, 255, 0.9) 0%, rgba(224, 242, 254, 0.9) 100%)',
                border: '1px solid rgba(58, 133, 201, 0.2)',
                boxShadow: '0 2px 8px rgba(58, 133, 201, 0.08)',
              }}
            >
              <LifeBuoy className="w-5 h-5" />
              Trung tâm hỗ trợ
            </button>
          </Link>
        </motion.div>
      </div>

      {/* Hình khối trang trí theo màu chủ đạo */}
      <motion.div
        className="absolute top-20 left-10 w-20 h-20 rounded-full"
        style={{
          border: '2px solid rgba(58, 133, 201, 0.2)',
          background: 'radial-gradient(circle at 60% 40%, rgba(147, 197, 253, 0.25), transparent 70%)',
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
          background: 'rgba(58, 133, 201, 0.15)',
        }}
        animate={{ rotate: [0, 180, 360], y: [0, -16, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute top-1/3 right-20 w-12 h-12 rounded-md"
        style={{
          border: '2px solid rgba(125, 211, 252, 0.4)',
        }}
        animate={{ rotate: -360, x: [0, 10, 0] }}
        transition={{
          rotate: { duration: 7, repeat: Infinity, ease: "linear" },
          x: { duration: 2.2, repeat: Infinity },
        }}
      />
    </div>
  );
};

export default NotFound;
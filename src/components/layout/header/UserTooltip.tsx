import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { IUser } from "@/interfaces/model/IUser.interface";
import { getInitials } from "@/lib/common.until";
import { LogOut, User, FileText, SquareUser, LogIn, RotateCcwKey } from "lucide-react";
import { memo } from "react";
import { Link } from "react-router-dom";

interface UserTooltipProps {
    user: IUser | null;
    logout: () => void;
    iconColor?: string;
}

function UserTooltip({ user, logout, iconColor = "currentColor" }: UserTooltipProps) {
    if (!user) {
        return (
            <Tooltip>
                <TooltipTrigger asChild>
                    <div
                        aria-label="Tài khoản"
                        className="p-1 rounded-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                        <User color={iconColor} />
                    </div>
                </TooltipTrigger>
                <TooltipContent
                    side="bottom"
                    align="center"
                    className="w-48 p-0 overflow-hidden bg-white border border-gray-200 shadow-xl"
                >
                    <div className="flex flex-col">
                        <Link
                            to="/dang-nhap"
                            className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-gray-700 transition-colors border-b border-gray-50 hover:bg-gray-50 hover:text-primary"
                        >
                            <LogIn size={16} />
                            <span>Đăng nhập</span>
                        </Link>
                        <Link
                            to="/dang-ky"
                            className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-primary"
                        >
                            <SquareUser size={16} />
                            <span>Đăng ký</span>
                        </Link>
                    </div>
                </TooltipContent>
            </Tooltip>
        );
    }

    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <div
                    aria-label="Tài khoản"
                    className="relative rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                    <div className="flex items-center justify-center font-semibold text-white transition-colors rounded-full text-md bg-primary w-9 h-9 hover:bg-primary/90">
                        {getInitials(user.fullName)}
                    </div>
                </div>
            </TooltipTrigger>

            <TooltipContent
                side="bottom"
                align="center"
                className="p-0 overflow-hidden bg-white border border-gray-200 shadow-xl w-64"
            >
                <div className="flex flex-col">
                    {/* Header */}
                    <div className="px-4 py-3 border-b border-gray-100">
                        <p className="font-bold text-gray-800 text-md">Tổng quan tài khoản</p>
                    </div>

                    {/* Menu Items */}
                    <div className="py-2">
                        <Link
                            to="/tai-khoan"
                            className="flex items-center gap-3 px-4 py-2.5 text-md text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
                        >
                            <FileText size={16} />
                            <span>Thông tin cá nhân</span>
                        </Link>
                        <Link
                            to="/doi-mat-khau"
                            className="flex items-center gap-3 px-4 py-2.5 text-md text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
                        >
                            <RotateCcwKey size={16} />
                            <span>Đổi mật khẩu</span>
                        </Link>
                    </div>

                    {/* Footer - Logout */}
                    <div className="p-2 border-t border-gray-100">
                        <button
                            onClick={logout}
                            className="flex items-center justify-center w-full gap-2 px-4 py-2 font-medium text-white transition-all border rounded-md border-primary text-md bg-primary hover:bg-white hover:text-primary hover:border-primary"
                        >
                            <span>Đăng xuất</span>
                            <LogOut size={16} />
                        </button>
                    </div>
                </div>
            </TooltipContent>
        </Tooltip>
    );
}

export default memo(UserTooltip);

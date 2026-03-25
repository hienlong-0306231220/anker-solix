import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { IUser } from "@/interfaces/model/IUser.interface";
import { getInitials } from "@/lib/common.until";
import { LogOut, User, FileText, SquareUser, LogIn, RotateCcwKey } from "lucide-react";
import { memo, useState } from "react";
import { Link } from "react-router-dom";

interface UserPopoverProps {
    user: IUser | null;
    logout: () => void;
}

function UserPopover({ user, logout }: UserPopoverProps) {
    const [open, setOpen] = useState(false);

    const handleClose = () => setOpen(false);

    if (!user) {
        return (
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <button
                        aria-label="Tài khoản"
                        className="flex flex-col items-center gap-1 text-coffee-600 hover:text-coffee-800"
                    >
                        <User size={22} />
                        <span className="text-xs">Tài khoản</span>
                    </button>
                </PopoverTrigger>
                <PopoverContent
                    side="top"
                    align="center"
                    sideOffset={12}
                    className="w-40 p-0 overflow-hidden bg-white border border-gray-200 shadow-lg rounded-lg"
                >
                    <div className="flex flex-col">
                        <Link
                            to="/dang-nhap"
                            onClick={handleClose}
                            className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 transition-colors border-b border-gray-50 hover:bg-gray-50 hover:text-primary"
                        >
                            <LogIn size={14} />
                            <span>Đăng nhập</span>
                        </Link>
                        <Link
                            to="/dang-ky"
                            onClick={handleClose}
                            className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-50 hover:text-primary"
                        >
                            <SquareUser size={14} />
                            <span>Đăng ký</span>
                        </Link>
                    </div>
                </PopoverContent>
            </Popover>
        );
    }

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <button
                    aria-label="Tài khoản"
                    className="flex flex-col items-center gap-1 text-coffee-600 hover:text-coffee-800"
                >
                    <div className="w-[22px] h-[22px] flex items-center justify-center bg-primary rounded-full text-[10px] font-bold text-white border border-primary">
                        {getInitials(user.fullName ?? "")}
                    </div>
                    <span className="text-xs">Tài khoản</span>
                </button>
            </PopoverTrigger>

            <PopoverContent
                side="top"
                align="center"
                sideOffset={12}
                className="p-0 overflow-hidden bg-white border border-gray-200 shadow-lg rounded-lg w-52"
            >
                <div className="flex flex-col">
                    {/* Header */}
                    <div className="px-3 py-2 border-b border-gray-100">
                        <p className="font-semibold text-gray-800 text-sm">Tổng quan tài khoản</p>
                    </div>

                    {/* Menu Items */}
                    <div className="py-1">
                        <Link
                            to="/tai-khoan"
                            onClick={handleClose}
                            className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
                        >
                            <FileText size={14} />
                            <span>Thông tin cá nhân</span>
                        </Link>
                        <Link
                            to="/doi-mat-khau"
                            onClick={handleClose}
                            className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
                        >
                            <RotateCcwKey size={14} />
                            <span>Đổi mật khẩu</span>
                        </Link>
                    </div>

                    {/* Footer - Logout */}
                    <div className="p-2 border-t border-gray-100">
                        <button
                            onClick={() => {
                                logout();
                                handleClose();
                            }}
                            className="flex items-center justify-center w-full gap-2 px-3 py-1.5 text-sm font-medium text-white transition-all border rounded-md border-primary bg-primary hover:bg-white hover:text-primary hover:border-primary"
                        >
                            <span>Đăng xuất</span>
                            <LogOut size={14} />
                        </button>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    );
}

export default memo(UserPopover);

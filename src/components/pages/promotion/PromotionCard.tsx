import { IPromotionBase } from "@/interfaces/model/IPromotion.interface";
import { CalendarClock, CalendarDays } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";





const PromotionCard: React.FC<{ data: IPromotionBase }> = ({ data }) => {
    // Màu chủ đạo

    return (
        <div className={`group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl border border-gray-100 ${data.isExpired ? 'opacity-70 grayscale' : ''}`}>

            {/* --- Phần hình ảnh --- */}
            <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                    src={data.picture}
                    alt={data.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Badge danh mục */}
                <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold shadow-sm backdrop-blur-sm text-primary"  >
                    {data.categoryName}
                </div>

                {/* Overlay nếu đã hết hạn */}
                {data.isExpired && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-[1px]">
                        <span className="rounded-md border-2 border-white px-4 py-2 font-bold text-white uppercase tracking-widest">
                            Đã kết thúc
                        </span>
                    </div>
                )}
            </div>

            {/* --- Phần nội dung --- */}
            <div className="flex flex-1 flex-col p-5">

                {/* Ngày tạo & Tác giả (Optional) */}
                <div className="mb-2 flex items-center text-xs text-text_primary">
                    <span>{data.author}</span>
                    <span className="mx-2">•</span>
                    <span>{data.createdAt.split(' ')[0]}</span>
                </div>

                {/* Tiêu đề */}
                <h3 className="mb-3 flex-1 text-lg font-bold leading-tight text-text_primary transition-colors line-clamp-2 group-hover:text-primary">
                    <Link to={`/khuyen-mai/${data.slug}`} title={data.title}>
                        {data.title}
                    </Link>
                </h3>

                {/* Thời gian khuyến mãi (Highlight box) */}
                <div className="mb-4 rounded-lg bg-blue-50 p-3 border border-blue-100">
                    <p className="mb-1 text-xs font-semibold text-text_primary uppercase tracking-wide">Thời gian áp dụng:</p>
                    <div className="flex flex-col gap-1 text-sm font-medium text-text_primary">
                        <div className="flex items-center gap-2">
                            <CalendarDays size={16} color="#3a85c9" strokeWidth={2} />
                            <span>Bắt đầu: {data.startDate}</span>
                        </div>

                        {/* Dòng Kết thúc */}
                        <div className="flex items-center gap-2">
                            <CalendarClock size={16} color="#ef4444" strokeWidth={2} />
                            <span className={`${data.isExpired ? 'text-red-500' : ''}`}>
                                Kết thúc: {data.endDate}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Button Action */}
                <Link
                    to={`/khuyen-mai/${data.slug}`}
                    className={`${data.isExpired ? '' : 'text-primary'}  mt-auto flex w-full items-center justify-center rounded-lg py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:brightness-110 ${data.isExpired ? 'cursor-not-allowed bg-gray-400' : 'bg-[#3a85c9]'}`}

                >
                    {data.isExpired ? 'Đã hết hạn' : 'Xem chi tiết'}
                    {!data.isExpired && (
                        <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                    )}
                </Link>
            </div>
        </div>
    );
};



export default PromotionCard;

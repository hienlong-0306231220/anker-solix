import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Briefcase, Calendar, Users, GraduationCap, DollarSign, Clock, Download } from "lucide-react";
import { IRecruitDetail } from "@/interfaces/model/IRecruit.interface";
import RecruitApplyModal from "./RecruitApplyModal";

interface Props {
    recruit: IRecruitDetail;
}

export default function RecruitDetailInfo({ recruit }: Props) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="bg-[#FFFBF0] border border-[#FFE082] rounded-xl p-6 mb-8">
            <h1 className="text-xl md:text-3xl font-bold text-blue-700 mb-4 md:mb-6">
                {recruit.title}
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-6 gap-x-8 mb-8">
                {/* Row 1 */}
                <div className="flex flex-col gap-1">
                    <span className="text-sm text-gray-500">Mức lương</span>
                    <div className="flex items-center gap-2 font-bold text-[#D32F2F]">
                        <DollarSign size={18} />
                        <span>{recruit.salary}</span>
                    </div>
                </div>

                <div className="flex flex-col gap-1">
                    <span className="text-sm text-gray-500">Kinh nghiệm</span>
                    <div className="flex items-center gap-2 font-medium text-gray-800">
                        <Briefcase size={18} className="text-blue-600" />
                        <span>{recruit.experience}</span>
                    </div>
                </div>
                <div className="flex flex-col gap-1">
                    <span className="text-sm text-gray-500">Số lượng</span>
                    <div className="flex items-center gap-2 font-medium text-gray-800">
                        <Users size={18} className="text-blue-600" />
                        <span>{recruit.quantity} người</span>
                    </div>
                </div>


                {/* Row 2 */}
                <div className="flex flex-col gap-1">
                    <span className="text-sm text-gray-500">Hình thức</span>
                    <div className="flex items-center gap-2 font-medium text-gray-800">
                        <Clock size={18} className="text-blue-600" />
                        <span>{recruit.form}</span>
                    </div>
                </div>

                <div className="flex flex-col gap-1">
                    <span className="text-sm text-gray-500">Bằng cấp</span>
                    <div className="flex items-center gap-2 font-medium text-gray-800">
                        <GraduationCap size={18} className="text-blue-600" />
                        <span>{recruit.degree}</span>
                    </div>
                </div>

                <div className="flex flex-col gap-1">
                    <span className="text-sm text-gray-500">Hạn nộp</span>
                    <div className="flex items-center gap-2 font-medium text-gray-800">
                        <Calendar size={18} className="text-blue-600" />
                        <span>{recruit.expirationDate}</span>
                    </div>
                </div>
            </div>

            <div className="flex md:items-center items-start gap-2 text-text_primary mb-6 text-md">
                <MapPin size={18} />
                <span>{recruit.address}</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
                <p className="text-sm text-red-500 italic mb-2 col-span-full w-full">
                    * Lưu ý: Vui lòng tải phiếu thông tin ứng viên, điền đầy đủ thông tin và đính kèm khi ứng tuyển.
                </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="px-8 py-3 bg-primary hover:bg-primary/80 text-white font-bold rounded-md shadow-sm transition-colors text-center"
                >
                    Ứng tuyển ngay
                </button>
                <Link
                    to={recruit.linkForm}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md shadow-sm transition-colors"
                >
                    <Download size={18} />
                    <span>Tải phiếu</span>
                </Link>
            </div>

            <RecruitApplyModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                recruitTitle={recruit.title}
                recruitId={recruit.id}
            />
        </div>
    );
}

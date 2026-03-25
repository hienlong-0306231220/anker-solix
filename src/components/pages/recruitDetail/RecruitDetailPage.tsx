import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Post from "@/components/common/Post";
import RecruitSidebar from "./RecruitSidebar";
import RecruitDetailInfo from "./RecruitDetailInfo";
import { MapPin, Briefcase, GraduationCap, Clock, FileText } from "lucide-react";
import { useGetRecruitDetail, useGetRelatedRecruits } from "@/features/recruit.feature";
import PageLoader from "@/components/common/PageLoader";

export default function RecruitDetailPage() {
    // In real app, use slug to fetch data
    const { slug } = useParams();

    const slugKey = slug || "";

    const { data: detailData, isLoading: isDetailLoading } = useGetRecruitDetail(slugKey);
    const { data: relatedData, isLoading: isRelatedLoading } = useGetRelatedRecruits(slugKey);

    const recruit = detailData?.data;
    const relatedRecruits = relatedData?.data || [];

    if (isDetailLoading) {
        return (
            <PageLoader />
        )
    }

    if (!recruit) return <div className="text-center py-20 text-gray-500">Không tìm thấy thông tin tuyển dụng</div>;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="container mx-auto px-4 py-8 max-w-7xl"
        >
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Main Content - 3/4 */}
                <div className="w-full lg:w-3/4">
                    <RecruitDetailInfo recruit={recruit} />

                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
                        <h2 className="text-xl font-bold text-primary mb-6 uppercase border-b pb-2">
                            Chi tiết công việc
                        </h2>

                        {/* Description Render */}
                        <div className="mb-10">
                            <Post data={recruit.description} />
                        </div>

                        {/* Summary Footer */}
                        <div className="pt-8 mt-8">
                            <h3 className="text-xl font-bold text-primary mb-6 uppercase border-b pb-2">Thông tin tóm tắt</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                                <div className="flex items-start gap-3">
                                    <div className="mt-1 text-primary">
                                        <Briefcase size={20} />
                                    </div>
                                    <div>
                                        <div className="text-text_primary uppercase text-xs font-semibold mb-1">Vị trí</div>
                                        <div className="font-medium text-text_primary/80">{recruit.position}</div>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="mt-1 text-primary">
                                        <GraduationCap size={20} />
                                    </div>
                                    <div>
                                        <div className="text-text_primary uppercase text-xs font-semibold mb-1">Bằng cấp</div>
                                        <div className="font-medium text-text_primary/80">{recruit.degree}</div>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="mt-1 text-primary">
                                        <FileText size={20} />
                                    </div>
                                    <div>
                                        <div className="text-text_primary uppercase text-xs font-semibold mb-1">Kinh nghiệm</div>
                                        <div className="font-medium text-text_primary/80">{recruit.experience}</div>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="mt-1 text-primary">
                                        <Clock size={20} />
                                    </div>
                                    <div>
                                        <div className="text-text_primary uppercase text-xs font-semibold mb-1">Hình thức</div>
                                        <div className="font-medium text-text_primary/80">{recruit.form}</div>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3 md:col-span-2">
                                    <div className="mt-1 text-primary">
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <div className="text-text_primary uppercase text-xs font-semibold mb-1">Địa điểm làm việc</div>
                                        <div className="font-medium text-text_primary/80">{recruit.address}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar - 1/4 */}
                <div className="w-full lg:w-1/4">
                    <RecruitSidebar relatedRecruits={relatedRecruits} />
                </div>
            </div>
        </motion.div>
    );
}

import { MapPin, Briefcase, Calendar, User } from "lucide-react";
import { Link } from "react-router-dom";
import { IRecruitBase } from "@/interfaces/model/IRecruit.interface";

interface Props {
    recruit: IRecruitBase;
}

export default function RecruitCard({ recruit }: Props) {
    const { title, picture, slug, salary, form, quantity, address, expirationDate, experience, position, degree } = recruit;

    return (
        <article className="group flex flex-col h-full bg-white rounded-xl overflow-hidden border border-transparent border-b-4 shadow-md hover:shadow-lg hover:-translate-y-2 hover:border-b-primary focus-within:ring-2 focus-within:ring-primary transition-all duration-300">
            {/* Thumbnail */}
            <div className="relative overflow-hidden aspect-[16/9] bg-gray-50">
                <Link to={`/tuyen-dung/${slug}`} tabIndex={-1}>
                    <img
                        src={picture}
                        alt={title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                    />
                </Link>
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col flex-1 gap-3">
                {/* Title */}
                <h3 className="text-lg font-bold text-[#333] mb-1 leading-snug group-hover:text-primary transition-colors text-pretty line-clamp-2 min-h-[3.5rem]">
                    <Link to={`/tuyen-dung/${slug}`} className="focus-visible:outline-none">
                        {title}
                    </Link>
                </h3>

                {/* Salary */}
                <div className="flex items-center gap-2 mb-1">
                    <span className="text-green-600 font-bold text-lg">{salary}</span>
                </div>

                {/* Info List */}
                <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-start gap-2.5">
                        <MapPin size={18} className="translate-y-0.5 shrink-0" />
                        <span className="line-clamp-1">{address}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                        <Briefcase size={18} className="translate-y-0.5 shrink-0" />
                        <span className="line-clamp-1">Kinh nghiệm: {experience}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                        <Calendar size={18} className="translate-y-0.5 shrink-0" />
                        <span>Hạn nộp: {expirationDate}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                        <User size={18} className="translate-y-0.5 shrink-0" />
                        <span>Số lượng: {quantity}</span>
                    </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-2">
                    {position && (
                        <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded-full">
                            {position}
                        </span>
                    )}
                    {degree && (
                        <span className="px-3 py-1 bg-purple-50 text-purple-600 text-xs font-medium rounded-full">
                            {degree}
                        </span>
                    )}
                    {form && (
                        <span className="px-3 py-1 bg-purple-50 text-purple-600 text-xs font-medium rounded-full">
                            {form}
                        </span>
                    )}
                </div>

                {/* Spacer */}
                <div className="flex-grow min-h-[1rem]" />

                {/* Footer Button */}
                <div className="mt-auto pt-2">
                    <Link
                        to={`/tuyen-dung/${slug}`}
                        className="block w-full text-center py-2.5 bg-primary hover:bg-white hover:text-primary border border-primary text-white font-bold rounded-lg transition-colors shadow-sm hover:shadow-md"
                    >
                        Ứng tuyển ngay
                    </Link>
                </div>
            </div>
        </article>
    );
}

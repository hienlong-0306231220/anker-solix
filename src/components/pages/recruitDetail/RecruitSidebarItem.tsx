import { Link } from "react-router-dom";
import { DollarSign, MapPin } from "lucide-react";
import { IRecruitBase } from "@/interfaces/model/IRecruit.interface";

interface Props {
    item: IRecruitBase;
}

export default function RecruitSidebarItem({ item }: Props) {
    return (
        <div className="bg-white border border-gray-100 rounded-lg p-3 hover:shadow-md transition-shadow">
            <Link
                to={`/tuyen-dung/${item.slug}`}
                className="block font-medium text-primary hover:text-primary/80 mb-2 line-clamp-2"
            >
                {item.title}
            </Link>
            <div className="space-y-1.5 text-sm text-text_primary/80">
                <div className="flex items-center gap-2">
                    <DollarSign size={14} className="text-primary shrink-0" />
                    <span className="font-semibold text-text_primary/80">{item.salary}</span>
                </div>
                <div className="flex items-start gap-2">
                    <MapPin size={14} className="text-primary shrink-0 translate-y-0.5" />
                    <span className="line-clamp-3 text-text_primary/80">{item.address}</span>
                </div>
            </div>
            <div className="mt-2 text-xs text-center inline-block px-2 py-1 bg-primary/5 text-primary rounded-full">
                {item.position}
            </div>
        </div>
    );
}

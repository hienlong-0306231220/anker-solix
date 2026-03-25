import { IRecruitBase } from "@/interfaces/model/IRecruit.interface";
import RecruitSidebarItem from "./RecruitSidebarItem";

interface Props {
    relatedRecruits: IRecruitBase[];
}

export default function RecruitSidebar({ relatedRecruits }: Props) {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h3 className="text-lg font-bold text-text_primary mb-4">Việc làm liên quan</h3>
            <div className="space-y-4">
                {relatedRecruits.map((item) => (
                    <RecruitSidebarItem key={item.id} item={item} />
                ))}
            </div>

            {relatedRecruits.length === 0 && (
                <p className="text-text_primary/80 text-sm">Chưa có công việc liên quan</p>
            )}
        </div>
    );
}

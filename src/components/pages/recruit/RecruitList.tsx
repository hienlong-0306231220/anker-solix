import { IRecruitBase } from "@/interfaces/model/IRecruit.interface";
import RecruitCard from "./RecruitCard";
import { CopyX } from "lucide-react";

interface Props {
    recruits: IRecruitBase[];
}

export default function RecruitList({ recruits }: Props) {
    if (!recruits || recruits.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <CopyX size={32} />
                </div>
                <p className="text-lg font-medium">Không tìm thấy tin tuyển dụng nào</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recruits.map((recruit) => (
                <RecruitCard key={recruit.id} recruit={recruit} />
            ))}
        </div>
    );
}

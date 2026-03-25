import Post from "@/components/common/Post";
import { IPolicyDetail } from "@/interfaces/model/IPolicy.interface";
import { Clock } from "lucide-react";

interface PolicyDetailProps {
    data: IPolicyDetail;
}

export default function PolicyDetail({ data }: PolicyDetailProps) {
    return (
        <div className="animate-in fade-in duration-500">
            <h1 className="text-2xl md:text-3xl font-bold text-center text-slate-900 mb-6 uppercase">
                {data.title}
            </h1>

            {data.createdAt && (
                <div className="flex items-center justify-center gap-2 text-slate-500 text-sm mb-8">
                    <Clock className="w-4 h-4" />
                    <span>{data.createdAt}</span>
                    {/* <span>{moment(data.createdAt, "DD-MM-YYYY HH:mm:ss").format("YYYY-MM-DD HH:mm:ss")}</span> */}
                </div>
            )}
            <div>
                <Post data={data.description} />
            </div>
        </div>
    );
}

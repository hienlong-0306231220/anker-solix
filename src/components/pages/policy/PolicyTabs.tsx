import { IPolicy } from "@/interfaces/model/IPolicy.interface";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

interface PolicyTabsProps {
    policies: IPolicy[];
    activeSlug?: string;
}

export default function PolicyTabs({ policies, activeSlug }: PolicyTabsProps) {
    const navigate = useNavigate();

    const handleTabClick = (slug: string) => {
        navigate(`/chinh-sach/${slug}`);
    };

    return (
        <div className="flex flex-nowrap md:flex-wrap gap-3 overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:justify-center md:pb-0 mb-6 md:mb-8 no-scrollbar">
            {policies.map((policy) => {
                const isActive = policy.slug === activeSlug;
                return (
                    <button
                        key={policy.id}
                        onClick={() => handleTabClick(policy.slug)}
                        className={cn(
                            "px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 border whitespace-nowrap flex-shrink-0",
                            isActive
                                ? "bg-primary text-white border-primary shadow-md"
                                : "bg-white text-slate-600 border-slate-200 hover:border-primary/50 hover:text-primary"
                        )}
                    >
                        {policy.title}
                    </button>
                );
            })}
        </div>
    );
}

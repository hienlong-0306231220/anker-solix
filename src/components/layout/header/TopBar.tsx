import { bannerKeys } from "@/constants/values.constant";
import { useBanner } from "@/hooks/useBanner";
import { IAdvertise } from "@/interfaces/model/IAdvertise.interface";
import { Link } from "react-router-dom";

export const TopBar = () => {
    const topBarContent = useBanner(bannerKeys.topHeader) as IAdvertise[] | null;

    if (!topBarContent || !Array.isArray(topBarContent)) {
        return null;
    }

    return (
        <div className="hidden desktop:flex items-center justify-between w-full h-[46px] bg-primary text-white px-4 xl:px-8 text-[14px] font-medium z-40 relative">
            <div className="flex items-center gap-6 mx-auto max-w-7xl w-full">
                {/* Left Side: Commitments from Banner API */}
                <div className="flex items-center gap-6 flex-1 cursor-default">
                    {topBarContent.map((item) => (
                        <div
                            key={item.id}
                            className="flex items-center gap-1.5 hover:text-white/80 transition-colors"
                        >
                            {item.picture && (
                                <img
                                    src={item.picture}
                                    alt={item.title}
                                    width={16}
                                    height={16}
                                    className="object-contain"
                                />
                            )}
                            <span>{item.title}</span>
                        </div>
                    ))}
                </div>

                {/* Right Side: Actions */}
                <div className="flex items-center">
                    <Link
                        to="/kiem-tra-bao-hanh"
                        className="flex items-center gap-2 bg-transparent border border-white text-white px-4 py-1.5 rounded-sm hover:text-primary hover:bg-white transition-colors font-bold uppercase text-[12px] tracking-wide"
                    >
                        <span>Kiểm tra bảo hành</span>
                    </Link>
                </div>
            </div>
        </div>
    );
};

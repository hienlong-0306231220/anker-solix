import { Facebook, Twitter, Linkedin, Link2 } from "lucide-react";

export default function SocialShare() {
    return (
        <div className="flex items-center gap-3">
            <span className="font-bold text-[#333] text-sm">Chia sẻ:</span>
            <div className="flex gap-2">
                <button
                    className="w-8 h-8 rounded bg-black text-white flex items-center justify-center hover:bg-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                    aria-label="Chia sẻ lên Facebook"
                >
                    <Facebook size={16} />
                </button>
                <button
                    className="w-8 h-8 rounded bg-black text-white flex items-center justify-center hover:bg-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                    aria-label="Chia sẻ lên Twitter"
                >
                    <Twitter size={16} />
                </button>
                <button
                    className="w-8 h-8 rounded bg-black text-white flex items-center justify-center hover:bg-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                    aria-label="Chia sẻ lên Linkedin"
                >
                    <Linkedin size={16} />
                </button>
                <button
                    className="w-8 h-8 rounded bg-black text-white flex items-center justify-center hover:bg-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                    aria-label="Sao chép liên kết"
                >
                    <Link2 size={16} />
                </button>
            </div>
        </div>
    );
}

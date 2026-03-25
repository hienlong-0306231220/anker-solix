type Props = {
    title: string;
    children: React.ReactNode;
};

export default function SidebarWidget({ title, children }: Props) {
    return (
        <div>
            <h3 className="text-xl font-bold text-text_primary uppercase mb-4 relative">
                {title}
                {/* <span className="absolute bottom-[-2px] left-0 w-12 h-[2px] bg-coffee-800"></span> */}
            </h3>
            <div>
                {children}
            </div>
        </div>
    );
}
import { MessageCircle, Folder, User } from "lucide-react";
import { Link } from "react-router-dom";
import { IBlogBase } from "@/interfaces/model/IBlog.interface";

interface Props {
    blog: IBlogBase;
}
export default function BlogPostCard({ blog }: Props) {
    const { title, picture, createdAt, categoryName, slug, author = "Admin" } = blog;
    const comments = 0;
    return (
        <article className="group flex flex-col h-full bg-white rounded-xl overflow-hidden border border-transparent border-b-4 hover:border-b-primary shadow-md hover:shadow-lg focus-within:ring-2 focus-within:ring-primary transition-[shadow,border-color] duration-400">
            {/* Thumbnail */}
            <div className="relative overflow-hidden aspect-[4/3] bg-gray-100">
                <Link to={`/tin-tuc/${slug}`} tabIndex={-1}>
                    <img
                        src={blog.picture}
                        alt={title}
                        width={400}
                        height={300}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                </Link>

                {/* Date Badge */}
                <div className="absolute top-4 right-0 bg-primary text-white text-xs font-bold px-4 py-1.5 rounded-l-full shadow-md z-10">
                    {createdAt}
                </div>
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col flex-1">
                {/* Meta */}
                <div className="flex items-center gap-4 text-md text-[#333] mb-3">
                    <Link
                        to={`/${categoryName.toLowerCase()}`}
                        className="flex items-center gap-1.5 hover:text-primary cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                    >
                        <Folder size={16} fill="currentColor" aria-hidden="true" />
                        <span>{categoryName}</span>
                    </Link>
                    <span className="flex items-center gap-1.5" aria-label={`${comments} bình luận`}>
                        <MessageCircle size={16} fill="currentColor" aria-hidden="true" />
                        <span>{comments} Bình Luận</span>
                    </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-[#333] mb-3 leading-snug group-hover:text-primary transition-colors text-pretty line-clamp-2">
                    <Link to={`/tin-tuc/${slug}`} className="focus-visible:outline-none">
                        {blog.title}
                    </Link>
                </h3>

                {/* Spacer */}
                <div className="flex-grow" />

                {/* Author */}
                <div className="mt-auto pt-4 border-t border-gray-100 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-white" aria-hidden="true">
                        <User size={24} fill="white" />
                    </div>
                    <span className="text-sm text-gray-500 font-medium">{blog.author}</span>
                </div>
            </div>
        </article>
    );
}

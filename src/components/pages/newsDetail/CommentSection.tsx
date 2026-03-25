import { MessageCircle, User } from "lucide-react";

type Comment = {
    id: number;
    author: string;
    date: string;
    content: string;
    avatar?: string | null;
    replies?: Comment[];
};

type CommentSectionProps = {
    comments: Comment[];
};

export default function CommentSection({ comments }: CommentSectionProps) {
    return (
        <div className="mt-12">
            <h3 className="text-xl font-bold text-[#333] mb-6 flex items-center gap-2">
                <MessageCircle size={24} />
                {comments.length} Bình luận
            </h3>

            {/* Comment Form */}
            <div className="mb-10 p-6 rounded-xl border border-gray-250">
                <h4 className="text-lg font-semibold mb-4 text-[#333]">Để lại bình luận</h4>
                <form className="space-y-4">
                    <textarea
                        className="w-full p-4 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary min-h-[120px]"
                        placeholder="Bình luận của bạn*"
                        required
                    ></textarea>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                            type="text"
                            placeholder="Tên*"
                            className="w-full p-4 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                            required
                        />
                        <input
                            type="email"
                            placeholder="Email*"
                            className="w-full p-4 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-primary border border-primary text-white py-3 rounded-lg font-bold text-lg hover:bg-white hover:text-primary transition-colors uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
                    >
                        Đăng Bình Luận
                    </button>
                </form>
            </div>

            {/* Comment List */}
            <div className="space-y-6">
                {comments.map((comment) => (
                    <div key={comment.id}>
                        <div className="flex gap-4 border border-gray-100 p-6 rounded-xl">
                            <div className="flex-shrink-0">
                                <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                                    {comment.avatar ? (
                                        <img src={comment.avatar} alt={comment.author} className="w-full h-full object-cover" />
                                    ) : (
                                        <User size={24} className="text-gray-500" />
                                    )}
                                </div>
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex flex-col">
                                        <h5 className="font-bold text-[#333] text-lg">{comment.author}</h5>
                                        <span className="text-sm text-gray-500 mt-1">{comment.date}</span>
                                    </div>
                                    <button className="text-sm font-bold text-primary uppercase hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded">
                                        Trả lời
                                    </button>
                                </div>
                                <p className="text-gray-600 leading-relaxed">{comment.content}</p>
                            </div>
                        </div>

                        {/* Replies */}
                        {comment.replies && comment.replies.length > 0 && (
                            <div className="mt-4 space-y-4 ml-12">
                                {comment.replies.map((reply) => (
                                    <div key={reply.id} className="flex gap-4 border border-gray-100 p-6 rounded-xl bg-gray-50/50">
                                        <div className="flex-shrink-0">
                                            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                                                {reply.avatar ? (
                                                    <img src={reply.avatar} alt={reply.author} className="w-full h-full object-cover" />
                                                ) : (
                                                    <User size={20} className="text-gray-500" />
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex justify-between items-start mb-2">
                                                <div className="flex flex-col">
                                                    <h5 className="font-bold text-[#333] text-sm">{reply.author}</h5>
                                                    <span className="text-xs text-gray-500 mt-0.5">{reply.date}</span>
                                                </div>
                                                <button className="text-xs font-bold text-primary uppercase hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded">
                                                    Trả lời
                                                </button>
                                            </div>
                                            <p className="text-gray-600 text-sm">{reply.content}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

import { deleteComment } from "../services/comments";
import Button from "./ui/Button";

export default function CommentList({ comments, refresh }) {
    const currentUserId = localStorage.getItem("userId");
    const currentRole = localStorage.getItem("role");

    async function remove(commentId) {
        if (!window.confirm("Delete this comment?")) return;

        try {
            await deleteComment(commentId);
            refresh();
        } catch {
            alert("Unable to delete comment.");
        }
    }

    return (
        <div className="mt-8 pt-6 border-t border-[#374151]">
            <h2 className="text-[20px] font-semibold text-[#FFFFFF] mb-4">
                Comments ({comments.length})
            </h2>

            {comments.length === 0 ? (
                <p className="text-[#A1A1AA] text-[14px]">
                    No comments yet. Start the conversation!
                </p>
            ) : (
                <div className="space-y-3">
                    {comments.map((comment) => (
                        <div
                            key={comment.comment_id}
                            className="bg-[#101014] border border-[#374151] p-4 rounded-[8px]"
                        >
                            <div className="flex justify-between items-start gap-4">
                                <div>
                                    <h3 className="text-[14px] font-semibold text-[#FFFFFF]">
                                        {comment.user.username}
                                    </h3>

                                    <span className="text-[12px] text-[#A1A1AA] mt-0.5 block">
                                        {new Date(comment.created_at).toLocaleString(undefined, {
                                            dateStyle: "medium",
                                            timeStyle: "short",
                                        })}
                                    </span>
                                </div>

                                {(currentUserId === comment.user.user_id ||
                                    currentRole === "ADMIN") && (
                                    <Button
                                        size="sm"
                                        variant="danger"
                                        onClick={() => remove(comment.comment_id)}
                                    >
                                        Delete
                                    </Button>
                                )}
                            </div>

                            <p className="mt-3 text-[#FFFFFF]/90 text-[14px] leading-[22px] whitespace-pre-wrap">
                                {comment.content}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

import { deleteComment } from "../services/comments";

import Button from "./ui/Button";

export default function CommentList({

    comments,

    refresh,

}) {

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

        <div className="mt-8 pt-8 border-t border-slate-800/60">

            <h2 className="text-2xl font-bold text-white mb-6">

                Comments ({comments.length})

            </h2>

            {comments.length === 0 ? (

                <p className="text-slate-500 text-sm">

                    No comments yet. Start the conversation!

                </p>

            ) : (

                <div className="space-y-4">

                    {comments.map((comment) => (

                        <div

                            key={comment.comment_id}

                            className="bg-[#2B2D31] border border-slate-800/60 p-5 rounded-2xl transition duration-200 hover:border-[#5865F2]/20"

                        >

                            <div className="flex justify-between items-start">

                                <div>

                                    <h3 className="font-bold text-[#8EA1FF]">

                                        {comment.user.username}

                                    </h3>

                                    <span className="text-xs text-slate-500 mt-0.5 block">

                                        {new Date(comment.created_at).toLocaleString(undefined, {

                                            dateStyle: "medium",

                                            timeStyle: "short",

                                        })}

                                    </span>

                                </div>

                                {(localStorage.getItem("userId") === comment.user.user_id ||

                                    localStorage.getItem("role") === "ADMIN") && (

                                    <Button

                                        variant="danger"

                                        className="py-1 px-3 text-xs"

                                        onClick={() => remove(comment.comment_id)}

                                    >

                                        Delete

                                    </Button>

                                )}

                            </div>

                            <p className="mt-4 text-slate-200 text-sm leading-relaxed whitespace-pre-wrap">

                                {comment.content}

                            </p>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

}
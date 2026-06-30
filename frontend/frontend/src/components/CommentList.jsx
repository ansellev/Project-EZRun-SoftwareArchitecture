import { deleteComment } from "../services/comments";

export default function CommentList({

    comments,

    refresh,

}) {

    async function remove(commentId) {

        if (

            !window.confirm(

                "Delete this comment?"

            )

        ) return;

        try {

            await deleteComment(commentId);

            refresh();

        }

        catch {

            alert(

                "Unable to delete comment."

            );

        }

    }

    return (

        <div className="mt-10">

            <h2

                className="text-3xl text-cyan-400 mb-6"

            >

                Comments

            </h2>

            {

                comments.length === 0 &&

                <p>

                    No comments yet.

                </p>

            }

            {

                comments.map(comment=>(

                    <div

                        key={comment.comment_id}

                        className="glass p-5 mb-5 rounded-xl"

                    >

                        <div

                            className="flex justify-between"

                        >

                            <h3

                                className="font-bold"

                            >

                                {

                                    comment.user.username

                                }

                            </h3>

                            <small>

                                {

                                    new Date(

                                        comment.created_at

                                    )

                                    .toLocaleString()

                                }

                            </small>

                        </div>

                        <p

                            className="mt-4"

                        >

                            {

                                comment.content

                            }

                        </p>

                        {
(
    localStorage.getItem("userId") === comment.user.user_id ||
    localStorage.getItem("role") === "ADMIN"
) && (
    <button
        className="bg-red-500 px-4 py-2 rounded mt-5"
        onClick={() => remove(comment.comment_id)}
    >
        Delete
    </button>
)}

                    </div>

                ))

            }

        </div>

    );

}
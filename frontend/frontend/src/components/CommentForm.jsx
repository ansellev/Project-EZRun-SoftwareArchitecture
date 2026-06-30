import { useState } from "react";

export default function CommentForm({

    runId,

    onSubmit,

}) {

    const [content, setContent] = useState("");

    function submit(e) {

        e.preventDefault();

        if (!content.trim()) return;

        onSubmit({

            runId,

            content,

        });

        setContent("");

    }

    return (

        <form

            onSubmit={submit}

            className="glass p-6 rounded-xl mt-8"

        >

            <h2

                className="text-2xl text-cyan-400 mb-5"

            >

                Add Comment

            </h2>

            <textarea

                className="input"

                rows="4"

                placeholder="Write your comment..."

                value={content}

                onChange={(e)=>

                    setContent(e.target.value)

                }

            />

            <button

                className="neon-btn mt-5 px-6 py-3 rounded-xl"

            >

                Submit

            </button>

        </form>

    );

}
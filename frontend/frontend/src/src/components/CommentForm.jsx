import { useState } from "react";

import Button from "./ui/Button";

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

        <form onSubmit={submit} className="space-y-4">

            <h2 className="text-2xl font-bold text-white">

                Add Comment

            </h2>

            <textarea

                className="input"

                rows="3"

                placeholder="Write your comment..."

                value={content}

                onChange={(e) => setContent(e.target.value)}

                required

            />

            <Button type="submit" className="py-2.5 px-6">

                Post Comment

            </Button>

        </form>

    );

}
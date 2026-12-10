import { useState } from "react";
import Button from "./ui/Button";

export default function CommentForm({ runId, onSubmit }) {
    const [content, setContent] = useState("");
    const [submitting, setSubmitting] = useState(false);

    async function submit(e) {
        e.preventDefault();
        if (!content.trim()) return;

        try {
            setSubmitting(true);
            await onSubmit({
                runId,
                content: content.trim(),
            });
            setContent("");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <form onSubmit={submit} className="space-y-4">
            <h2 className="text-[20px] font-semibold text-[#FFFFFF]">
                Add Comment
            </h2>

            <textarea
                className="input min-h-[96px] resize-y"
                rows="3"
                placeholder="Share feedback or ask about strats..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                disabled={submitting}
                required
            />

            <Button type="submit" variant="primary" disabled={submitting}>
                {submitting ? "Posting..." : "Post Comment"}
            </Button>
        </form>
    );
}

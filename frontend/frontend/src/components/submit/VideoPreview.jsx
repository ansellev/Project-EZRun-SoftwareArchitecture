import { useMemo } from "react";
import { FaVideo } from "react-icons/fa";

export default function VideoPreview({ url, setUrl }) {
    const embedUrl = useMemo(() => {
        if (!url) return null;

        const regExp = /^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);

        if (!match || match[2].length !== 11) return null;
        return `https://www.youtube.com/embed/${match[2]}`;
    }, [url]);

    return (
        <div className="surface-card p-5 mt-5">
            <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-[8px] bg-[#1A1A20] border border-[#374151] flex items-center justify-center text-[#33BFFF]">
                    <FaVideo className="text-sm" />
                </div>
                <div>
                    <h2 className="text-[18px] font-semibold text-[#FFFFFF]">
                        Video Evidence
                    </h2>
                    <p className="text-[13px] text-[#A1A1AA]">
                        Provide a valid YouTube link for moderator verification.
                    </p>
                </div>
            </div>

            <input
                className="input"
                placeholder="https://www.youtube.com/watch?v=..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
            />

            {embedUrl && (
                <div className="mt-4 rounded-[8px] overflow-hidden border border-[#374151] bg-[#1A1A20]">
                    <iframe
                        className="w-full aspect-video"
                        src={embedUrl}
                        allowFullScreen
                        title="Video proof preview"
                    />
                </div>
            )}
        </div>
    );
}

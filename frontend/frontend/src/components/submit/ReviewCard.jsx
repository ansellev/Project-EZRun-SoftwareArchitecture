import {
    FaClock,
    FaDesktop,
    FaGamepad,
    FaLayerGroup,
    FaVideo,
} from "react-icons/fa";

function Row({ icon, title, value }) {
    return (
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 py-3 border-b border-[#374151] last:border-b-0">
            <div className="flex items-center gap-2.5 text-[14px] text-[#A1A1AA]">
                {icon}
                <span>{title}</span>
            </div>

            <div className="text-[14px] font-medium text-[#FFFFFF] break-all sm:text-right">
                {value || "-"}
            </div>
        </div>
    );
}

export default function ReviewCard({ game, category, platform, time, video }) {
    const pad = (v) => String(v || "0").padStart(2, "0");
    const formattedTime = `${pad(time.hours)}:${pad(time.minutes)}:${pad(time.seconds)}`;

    return (
        <div className="surface-card p-5">
            <h2 className="text-[18px] font-semibold text-[#FFFFFF] mb-3">
                Review Submission
            </h2>

            <Row icon={<FaGamepad />} title="Game" value={game?.title} />
            <Row icon={<FaLayerGroup />} title="Category" value={category?.name} />
            <Row icon={<FaDesktop />} title="Platform" value={platform} />
            <Row icon={<FaClock />} title="Final Time" value={formattedTime} />
            <Row icon={<FaVideo />} title="Video Proof" value={video} />
        </div>
    );
}

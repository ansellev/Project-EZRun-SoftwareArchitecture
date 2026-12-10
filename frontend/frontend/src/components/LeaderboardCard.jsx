import {
    FaArrowRight,
    FaGlobeAsia,
    FaPlayCircle,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import Card from "./ui/Card";
import Button from "./ui/Button";
import { formatDuration } from "../utils/format";

export default function LeaderboardCard({ run, rank }) {
    const medal =
        rank === 1
            ? "1st"
            : rank === 2
            ? "2nd"
            : rank === 3
            ? "3rd"
            : `#${rank}`;

    return (
        <Card className="hover:border-[#33BFFF] transition-colors duration-150">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <span className="inline-flex rounded-full bg-[#1A1A20] border border-[#374151] px-2.5 py-0.5 text-[12px] font-medium text-[#33BFFF]">
                        {medal}
                    </span>

                    <h2 className="mt-3 text-[18px] font-semibold text-[#FFFFFF]">
                        {run.user?.username || "Anonymous"}
                    </h2>
                </div>

                <div className="text-[18px] font-mono font-semibold text-[#FFFFFF]">
                    {run.formattedTime || formatDuration(run.time_seconds)}
                </div>
            </div>

            <div className="mt-3 text-[13px] text-[#A1A1AA] flex items-center gap-2">
                <FaGlobeAsia className="shrink-0" />
                <span>{run.user?.country || "Global"}</span>
            </div>

            <div className="mt-4 flex gap-2 pt-3 border-t border-[#374151]">
                {run.video_url && (
                    <Button
                        as="a"
                        size="sm"
                        variant="primary"
                        href={run.video_url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1"
                    >
                        <FaPlayCircle className="text-xs" />
                        <span>Watch</span>
                    </Button>
                )}

                <Button
                    size="sm"
                    variant="surface"
                    as={Link}
                    to={`/runs/${run.run_id}`}
                    className="flex-1"
                >
                    <span>Details</span>
                    <FaArrowRight className="text-[11px]" />
                </Button>
            </div>
        </Card>
    );
}

import { Link } from "react-router-dom";
import {
    FaArrowRight,
    FaCrown,
    FaGlobeAsia,
    FaPlayCircle,
} from "react-icons/fa";
import { formatDuration } from "../utils/format";

function PodiumCard({ run, rankLabel, isFirst = false }) {
    if (!run) return null;

    return (
        <div
            className={`rounded-[8px] border p-4 flex flex-col justify-between transition-colors ${
                isFirst
                    ? "bg-[#1A1A20] border-[#33BFFF]"
                    : "bg-[#101014] border-[#374151]"
            }`}
        >
            <div>
                <div className="flex items-center justify-between gap-2">
                    <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] font-medium ${
                            isFirst
                                ? "bg-[#33BFFF]/15 border-[#33BFFF]/40 text-[#33BFFF]"
                                : "bg-[#1A1A20] border-[#374151] text-[#FFFFFF]"
                        }`}
                    >
                        {isFirst && <FaCrown className="text-[#33BFFF]" />}
                        {rankLabel}
                    </span>

                    <span className="text-[12px] text-[#A1A1AA] flex items-center gap-1.5">
                        <FaGlobeAsia />
                        {run.user?.country || "Global"}
                    </span>
                </div>

                <h3 className="mt-4 text-[18px] font-semibold text-[#FFFFFF] truncate">
                    {run.user?.username || "Anonymous"}
                </h3>

                <p className="mt-1.5 font-mono text-[22px] font-bold text-[#FFFFFF]">
                    {run.formattedTime || formatDuration(run.time_seconds)}
                </p>
            </div>

            <div className="mt-4 pt-3 border-t border-[#374151] flex items-center gap-2">
                {run.video_url && (
                    <a
                        href={run.video_url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 h-9 rounded-[8px] bg-[#FFFFFF] hover:bg-[#E4E4E7] text-[#000000] text-[13px] font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                        <FaPlayCircle className="text-xs" />
                        <span>Watch</span>
                    </a>
                )}

                <Link
                    to={`/runs/${run.run_id}`}
                    className="flex-1 h-9 rounded-[4px] bg-[#101014] hover:border-[#33BFFF] border border-[#374151] text-[#FFFFFF] text-[13px] font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                    <span>Details</span>
                    <FaArrowRight className="text-[11px]" />
                </Link>
            </div>
        </div>
    );
}

export default function LeaderboardPodium({ leaderboard }) {
    if (!leaderboard || leaderboard.length === 0) return null;

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 items-end">
            <div className="order-2 md:order-1">
                <PodiumCard run={leaderboard[1]} rankLabel="2nd Place" />
            </div>
            <div className="order-1 md:order-2">
                <PodiumCard run={leaderboard[0]} rankLabel="1st Place" isFirst />
            </div>
            <div className="order-3">
                <PodiumCard run={leaderboard[2]} rankLabel="3rd Place" />
            </div>
        </div>
    );
}

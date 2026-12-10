import { useMemo } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaCheckCircle, FaGamepad, FaTrophy, FaUpload } from "react-icons/fa";
import { isGuest } from "../utils/auth";
import { formatDuration } from "../utils/format";

export default function DashboardHero({ runs = [], games = [], loading = false }) {
    const username = localStorage.getItem("username") || "Runner";
    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";

    const { featuredBoard, verifiedQueue } = useMemo(() => {
        const approved = runs.filter((r) => r.status === "APPROVED");

        const recentApproved = [...approved]
            .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
            .slice(0, 4);

        if (approved.length === 0) {
            return { featuredBoard: null, verifiedQueue: [] };
        }

        const groups = new Map();
        for (const run of approved) {
            const key = `${run.game_id}::${run.category_id}`;
            if (!groups.has(key)) {
                groups.set(key, []);
            }
            groups.get(key).push(run);
        }

        let bestGroup = [];
        for (const groupRuns of groups.values()) {
            if (groupRuns.length > bestGroup.length) {
                bestGroup = groupRuns;
            }
        }

        const sortedTop = [...bestGroup]
            .sort((a, b) => a.time_seconds - b.time_seconds)
            .slice(0, 3);

        const firstRun = sortedTop[0];
        const matchingGame = games.find((g) => g.game_id === firstRun?.game_id);

        return {
            featuredBoard: firstRun
                ? {
                    gameId: firstRun.game_id,
                    categoryId: firstRun.category_id,
                    gameTitle: firstRun.game?.title || matchingGame?.title || "Game",
                    categoryName: firstRun.category?.name || "Category",
                    imageUrl: matchingGame?.image_url
                        ? `${apiUrl}${matchingGame.image_url}`
                        : null,
                    runs: sortedTop,
                }
                : null,
            verifiedQueue: recentApproved,
        };
    }, [runs, games, apiUrl]);

    return (
        <section className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* LEFT HERO PANEL */}
            <div className="lg:col-span-7 surface-panel p-6 sm:p-8 flex flex-col justify-between gap-8">
                <div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#101014] border border-[#374151] px-3 py-1 text-[12px] font-medium text-[#33BFFF]">
                        Welcome back, {username}
                    </span>

                    <h1 className="mt-4 text-[28px] sm:text-[32px] font-bold leading-[38px] text-[#FFFFFF]">
                        Compete on verified speedrun boards
                    </h1>

                    <p className="mt-3 text-[16px] leading-[26px] tracking-[0.16px] text-[#A1A1AA] max-w-xl">
                        Browse supported games, compare official times, and submit your latest
                        attempts for moderator verification.
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                        <Link
                            to="/leaderboard"
                            className="inline-flex items-center justify-center gap-2 h-[40px] px-4 rounded-[8px] bg-[#FFFFFF] hover:bg-[#E4E4E7] text-[#000000] text-[14px] font-medium transition-colors"
                        >
                            <FaTrophy className="text-xs" />
                            <span>View Leaderboards</span>
                        </Link>

                        {!isGuest() && (
                            <Link
                                to="/submit-run"
                                className="inline-flex items-center justify-center gap-2 h-[40px] px-4 rounded-[4px] border border-[#FFFFFF]/80 hover:border-[#33BFFF] hover:text-[#33BFFF] text-[#FFFFFF] text-[14px] font-medium transition-colors"
                            >
                                <FaUpload className="text-xs" />
                                <span>Submit Run</span>
                            </Link>
                        )}
                    </div>
                </div>

                {/* REAL FEATURED BOARD PREVIEW */}
                <div className="rounded-[8px] bg-[#101014] border border-[#374151] p-4">
                    <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#374151]">
                        <div className="flex items-center gap-3 min-w-0">
                            {featuredBoard?.imageUrl ? (
                                <img
                                    src={featuredBoard.imageUrl}
                                    alt={featuredBoard.gameTitle}
                                    className="w-10 h-10 rounded-[4px] object-cover border border-[#374151] shrink-0"
                                />
                            ) : (
                                <div className="w-10 h-10 rounded-[4px] bg-[#1A1A20] border border-[#374151] flex items-center justify-center text-[#33BFFF] shrink-0">
                                    <FaGamepad />
                                </div>
                            )}

                            <div className="min-w-0">
                                <p className="text-[12px] text-[#A1A1AA]">Featured Board</p>
                                <h2 className="text-[16px] font-semibold text-[#FFFFFF] truncate">
                                    {loading
                                        ? "Loading featured board..."
                                        : featuredBoard
                                            ? `${featuredBoard.gameTitle} • ${featuredBoard.categoryName}`
                                            : "No Featured Board Yet"}
                                </h2>
                            </div>
                        </div>

                        {featuredBoard && (
                            <Link
                                to={`/leaderboard?gameId=${featuredBoard.gameId}&categoryId=${featuredBoard.categoryId}`}
                                className="text-[13px] font-medium text-[#33BFFF] hover:underline inline-flex items-center gap-1 shrink-0"
                            >
                                <span>Full Board</span>
                                <FaArrowRight className="text-[10px]" />
                            </Link>
                        )}
                    </div>

                    {loading ? (
                        <p className="py-4 text-[14px] text-[#A1A1AA]">
                            Fetching latest verified records...
                        </p>
                    ) : featuredBoard ? (
                        <div className="mt-3 space-y-2">
                            {featuredBoard.runs.map((run, idx) => (
                                <Link
                                    key={run.run_id}
                                    to={`/runs/${run.run_id}`}
                                    className="flex items-center justify-between gap-3 rounded-[4px] border border-[#374151] bg-[#1A1A20] hover:border-[#33BFFF] px-3 py-2 transition-colors"
                                >
                                    <div className="flex items-center gap-2.5 min-w-0">
                                        <span
                                            className={`text-[12px] font-semibold w-6 shrink-0 ${
                                                idx === 0 ? "text-[#33BFFF]" : "text-[#A1A1AA]"
                                            }`}
                                        >
                                            #{idx + 1}
                                        </span>
                                        <span className="text-[14px] font-medium text-[#FFFFFF] truncate">
                                            {run.user?.username || "Anonymous"}
                                        </span>
                                    </div>
                                    <span className="font-mono text-[14px] font-semibold text-[#FFFFFF] shrink-0">
                                        {formatDuration(run.time_seconds)}
                                    </span>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <p className="py-4 text-[14px] text-[#A1A1AA]">
                            No approved runs in the database yet. Submit or approve a run to populate this board.
                        </p>
                    )}
                </div>
            </div>

            {/* RIGHT PANEL — REAL VERIFIED QUEUE */}
            <div className="lg:col-span-5 surface-panel p-6 flex flex-col justify-between">
                <div>
                    <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#374151]">
                        <div className="flex items-center gap-2">
                            <FaCheckCircle className="text-[#33BFFF] text-sm" />
                            <h2 className="text-[18px] font-semibold text-[#FFFFFF]">
                                Verified Queue
                            </h2>
                        </div>
                        <span className="rounded-full bg-[#101014] border border-[#374151] px-2.5 py-0.5 text-[12px] text-[#A1A1AA]">
                            {verifiedQueue.length} Recent
                        </span>
                    </div>

                    {loading ? (
                        <p className="py-6 text-[14px] text-[#A1A1AA]">
                            Loading verified runs...
                        </p>
                    ) : verifiedQueue.length === 0 ? (
                        <div className="py-8 text-center">
                            <p className="text-[14px] text-[#A1A1AA]">
                                No verified runs recorded yet.
                            </p>
                            {!isGuest() && (
                                <Link
                                    to="/submit-run"
                                    className="inline-flex items-center justify-center mt-4 h-9 px-4 rounded-[8px] bg-[#FFFFFF] text-[#000000] text-[13px] font-medium"
                                >
                                    Submit First Run
                                </Link>
                            )}
                        </div>
                    ) : (
                        <div className="mt-4 space-y-2.5">
                            {verifiedQueue.map((run) => (
                                <Link
                                    key={run.run_id}
                                    to={`/runs/${run.run_id}`}
                                    className="block rounded-[8px] border border-[#374151] bg-[#101014] hover:border-[#33BFFF] p-3.5 transition-colors"
                                >
                                    <div className="flex items-center justify-between gap-3">
                                        <p className="text-[14px] font-medium text-[#FFFFFF] truncate">
                                            {run.user?.username || "Anonymous"}
                                        </p>
                                        <span className="font-mono text-[14px] font-semibold text-[#33BFFF] shrink-0">
                                            {formatDuration(run.time_seconds)}
                                        </span>
                                    </div>
                                    <div className="mt-1 flex items-center justify-between gap-2 text-[12px] text-[#A1A1AA]">
                                        <span className="truncate">
                                            {run.game?.title} • {run.category?.name}
                                        </span>
                                        <span className="shrink-0">
                                            {new Date(run.created_at).toLocaleDateString()}
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>

                <div className="mt-4 pt-4 border-t border-[#374151] flex items-center justify-between text-[13px]">
                    <span className="text-[#A1A1AA]">Official approved submissions</span>
                    <Link
                        to="/leaderboard"
                        className="font-medium text-[#FFFFFF] hover:text-[#33BFFF] transition-colors"
                    >
                        Explore all →
                    </Link>
                </div>
            </div>
        </section>
    );
}

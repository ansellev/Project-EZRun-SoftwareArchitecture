import { useEffect, useMemo, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import {
    FaArrowRight,
    FaCheckCircle,
    FaGamepad,
    FaPlayCircle,
    FaTrophy,
} from "react-icons/fa";
import Layout from "../components/Layout";
import { getGames } from "../services/games";
import { getRuns } from "../services/runs";
import { formatDuration } from "../utils/format";

const capabilities = [
    {
        icon: <FaGamepad />,
        title: "Game Catalog",
        description:
            "Explore supported titles, category rules, and dedicated boards in one place.",
    },
    {
        icon: <FaTrophy />,
        title: "Verified Rankings",
        description:
            "Every leaderboard entry is reviewed and sorted by verified completion time.",
    },
    {
        icon: <FaPlayCircle />,
        title: "Video Evidence",
        description:
            "Inspect full video proof and join strat discussions on every submitted run.",
    },
];

export default function Home() {
    const token = localStorage.getItem("token");
    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";

    const [games, setGames] = useState([]);
    const [runs, setRuns] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (token) return;
        let active = true;

        async function loadShowcase() {
            try {
                const [gamesRes, runsRes] = await Promise.all([
                    getGames(),
                    getRuns(1, 50),
                ]);

                if (active) {
                    setGames(gamesRes.data || []);
                    setRuns(runsRes.data || []);
                }
            } catch (err) {
                console.error(err);
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        loadShowcase();
        return () => {
            active = false;
        };
    }, [token]);

    const featuredBoard = useMemo(() => {
        const approved = runs.filter((r) => r.status === "APPROVED");
        if (approved.length === 0) return null;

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

        const topRuns = [...bestGroup]
            .sort((a, b) => a.time_seconds - b.time_seconds)
            .slice(0, 3);

        const first = topRuns[0];
        const matchingGame = games.find((g) => g.game_id === first?.game_id);

        return first
            ? {
                gameId: first.game_id,
                categoryId: first.category_id,
                gameTitle: first.game?.title || matchingGame?.title || "Game",
                categoryName: first.category?.name || "Category",
                imageUrl: matchingGame?.image_url
                    ? `${apiUrl}${matchingGame.image_url}`
                    : null,
                runs: topRuns,
            }
            : null;
    }, [runs, games, apiUrl]);

    if (token) {
        return <Navigate to="/dashboard" replace />;
    }

    const showcaseGames = games.slice(0, 4);

    return (
        <Layout fullBleed>
            <section className="border-b border-[#374151] bg-[#101014]">
                <div className="section py-12 sm:py-20">
                    <div className="grid lg:grid-cols-12 gap-8 items-center">
                        <div className="lg:col-span-7">
                            <span className="inline-flex items-center gap-2 rounded-full bg-[#1A1A20] border border-[#374151] px-3 py-1.5 text-[12px] font-medium text-[#33BFFF]">
                                Competitive Speedrunning Archive
                            </span>

                            <h1 className="mt-5 text-[32px] sm:text-[42px] font-bold leading-[1.16] text-[#FFFFFF]">
                                Race the clock. Own the leaderboard.
                            </h1>

                            <p className="mt-4 text-[16px] leading-[26px] tracking-[0.16px] text-[#A1A1AA] max-w-xl">
                                EZRUN is a game-focused speedrun platform for browsing active
                                titles, verifying video proof, and tracking official category records.
                            </p>

                            <div className="mt-8 flex flex-wrap gap-3">
                                <Link
                                    to="/games"
                                    className="inline-flex items-center justify-center h-[40px] px-4 rounded-[8px] bg-[#FFFFFF] hover:bg-[#E4E4E7] text-[#000000] text-[14px] font-medium transition-colors"
                                >
                                    Browse Games
                                </Link>

                                <Link
                                    to="/leaderboard"
                                    className="inline-flex items-center justify-center h-[40px] px-4 rounded-[4px] border border-[#FFFFFF]/80 hover:border-[#33BFFF] hover:text-[#33BFFF] text-[#FFFFFF] text-[14px] font-medium transition-colors"
                                >
                                    View Leaderboards
                                </Link>
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <div className="surface-panel p-5 space-y-4">
                                <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-[#374151]">
                                    <div className="flex items-center gap-3 min-w-0">
                                        {featuredBoard?.imageUrl ? (
                                            <img
                                                src={featuredBoard.imageUrl}
                                                alt={featuredBoard.gameTitle}
                                                className="w-10 h-10 rounded-[4px] object-cover border border-[#374151] shrink-0"
                                            />
                                        ) : (
                                            <div className="w-10 h-10 rounded-[4px] bg-[#101014] border border-[#374151] flex items-center justify-center text-[#33BFFF] shrink-0">
                                                <FaGamepad />
                                            </div>
                                        )}

                                        <div className="min-w-0">
                                            <p className="text-[12px] text-[#A1A1AA]">
                                                Featured Board
                                            </p>
                                            <h2 className="text-[18px] font-semibold text-[#FFFFFF] truncate">
                                                {loading
                                                    ? "Loading board..."
                                                    : featuredBoard
                                                        ? `${featuredBoard.gameTitle} • ${featuredBoard.categoryName}`
                                                        : "No Verified Runs Yet"}
                                            </h2>
                                        </div>
                                    </div>

                                    {featuredBoard && (
                                        <span className="rounded-full bg-[#101014] border border-[#374151] px-3 py-1 text-[12px] text-[#33BFFF] shrink-0">
                                            Verified
                                        </span>
                                    )}
                                </div>

                                {loading ? (
                                    <p className="py-6 text-[14px] text-[#A1A1AA]">
                                        Fetching verified speedruns...
                                    </p>
                                ) : featuredBoard ? (
                                    <div className="space-y-2">
                                        {featuredBoard.runs.map((run, idx) => (
                                            <Link
                                                key={run.run_id}
                                                to={`/runs/${run.run_id}`}
                                                className={`flex items-center justify-between gap-3 rounded-[8px] border px-3.5 py-2.5 transition-colors ${
                                                    idx === 0
                                                        ? "bg-[#101014] border-[#33BFFF]"
                                                        : "bg-[#101014] border-[#374151] hover:border-[#33BFFF]"
                                                }`}
                                            >
                                                <div className="flex items-center gap-3 min-w-0">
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
                                    <p className="py-6 text-[14px] text-[#A1A1AA]">
                                        No verified runs have been published yet. Sign up to submit the first official run.
                                    </p>
                                )}

                                <div className="pt-2 flex items-center justify-between text-[13px] text-[#A1A1AA]">
                                    <span className="inline-flex items-center gap-1.5">
                                        <FaCheckCircle className="text-[#33BFFF] text-xs" />
                                        Live database records
                                    </span>
                                    <Link
                                        to={
                                            featuredBoard
                                                ? `/leaderboard?gameId=${featuredBoard.gameId}&categoryId=${featuredBoard.categoryId}`
                                                : "/leaderboard"
                                        }
                                        className="font-medium text-[#FFFFFF] hover:text-[#33BFFF] inline-flex items-center gap-1 transition-colors"
                                    >
                                        <span>Open Leaderboard</span>
                                        <FaArrowRight className="text-[10px]" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {showcaseGames.length > 0 && (
                <section className="section pt-14">
                    <div className="flex items-end justify-between gap-4 mb-6">
                        <div>
                            <h2 className="text-[24px] font-bold leading-[29px] text-[#FFFFFF]">
                                Supported Games
                            </h2>
                            <p className="mt-1 text-[14px] text-[#A1A1AA]">
                                Jump directly into active speedrun leaderboards.
                            </p>
                        </div>

                        <Link
                            to="/games"
                            className="text-[14px] font-medium text-[#FFFFFF] hover:text-[#33BFFF] inline-flex items-center gap-1.5 transition-colors shrink-0"
                        >
                            <span>View All</span>
                            <FaArrowRight className="text-xs" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {showcaseGames.map((game) => (
                            <Link
                                key={game.game_id}
                                to={`/leaderboard?gameId=${game.game_id}`}
                                className="group rounded-[8px] border border-[#374151] bg-[#101014] hover:border-[#33BFFF] overflow-hidden transition-colors"
                            >
                                <div className="h-44 bg-[#1A1A20] border-b border-[#374151] overflow-hidden">
                                    {game.image_url ? (
                                        <img
                                            src={`${apiUrl}${game.image_url}`}
                                            alt={game.title}
                                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-[#33BFFF]/40">
                                            <FaGamepad className="text-4xl" />
                                        </div>
                                    )}
                                </div>

                                <div className="p-4">
                                    <h3 className="text-[16px] font-semibold text-[#FFFFFF] truncate">
                                        {game.title}
                                    </h3>
                                    <p className="mt-1 text-[13px] text-[#A1A1AA] line-clamp-2">
                                        {game.description || "Browse categories and top runs."}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            <section className="section py-14">
                <div className="mb-6">
                    <h2 className="text-[24px] font-bold leading-[29px] text-[#FFFFFF]">
                        Built for Speedrunners
                    </h2>
                    <p className="mt-1 text-[14px] text-[#A1A1AA]">
                        Streamlined submission, moderation, and discovery tools.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {capabilities.map((item) => (
                        <div
                            key={item.title}
                            className="surface-panel p-5 flex flex-col gap-3 hover:border-[#33BFFF] transition-colors"
                        >
                            <div className="w-9 h-9 rounded-[8px] bg-[#101014] border border-[#374151] flex items-center justify-center text-[#33BFFF] text-sm">
                                {item.icon}
                            </div>
                            <h3 className="text-[18px] font-semibold leading-[22px] text-[#FFFFFF]">
                                {item.title}
                            </h3>
                            <p className="text-[14px] leading-[22px] text-[#A1A1AA]">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-12 surface-panel p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h2 className="text-[24px] font-bold leading-[29px] text-[#FFFFFF]">
                            Ready to submit your personal best?
                        </h2>
                        <p className="mt-1.5 text-[14px] text-[#A1A1AA]">
                            Create your runner account to upload runs and compete on official boards.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3 shrink-0">
                        <Link
                            to="/register"
                            className="inline-flex items-center justify-center h-[40px] px-4 rounded-[8px] bg-[#FFFFFF] hover:bg-[#E4E4E7] text-[#000000] text-[14px] font-medium transition-colors"
                        >
                            Create Account
                        </Link>
                        <Link
                            to="/login"
                            className="inline-flex items-center justify-center h-[40px] px-4 rounded-[4px] border border-[#FFFFFF]/80 hover:border-[#33BFFF] hover:text-[#33BFFF] text-[#FFFFFF] text-[14px] font-medium transition-colors"
                        >
                            Sign In
                        </Link>
                    </div>
                </div>
            </section>
        </Layout>
    );
}

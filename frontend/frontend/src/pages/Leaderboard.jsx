import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import Layout from "../components/Layout";
import PageHeader from "../components/ui/PageHeader";
import Loading from "../components/ui/Loading";
import EmptyState from "../components/ui/EmptyState";
import LeaderboardPodium from "../components/LeaderboardPodium";

import { getGames } from "../services/games";
import { getCategoriesByGame } from "../services/categories";
import { getLeaderboard } from "../services/runs";
import { isGuest } from "../utils/auth";
import { formatDuration } from "../utils/format";

export default function Leaderboard() {
    const [searchParams, setSearchParams] = useSearchParams();
    const initialGameId = searchParams.get("gameId") || "";
    const initialCategoryId = searchParams.get("categoryId") || "";

    const [games, setGames] = useState([]);
    const [categories, setCategories] = useState([]);
    const [leaderboard, setLeaderboard] = useState([]);
    const [gameId, setGameId] = useState(initialGameId);
    const [categoryId, setCategoryId] = useState(initialCategoryId);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        let active = true;

        async function init() {
            try {
                const res = await getGames();
                if (active) {
                    setGames(res.data);
                }

                if (initialGameId) {
                    const catRes = await getCategoriesByGame(initialGameId);
                    if (active) {
                        setCategories(catRes.data);
                    }
                }

                if (initialGameId && initialCategoryId) {
                    setLoading(true);
                    const lbRes = await getLeaderboard(initialGameId, initialCategoryId);
                    if (active) {
                        setLeaderboard(lbRes.data);
                    }
                }
            } catch (err) {
                console.error(err);
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        init();
        return () => {
            active = false;
        };
    }, [initialGameId, initialCategoryId]);

    async function selectGame(id) {
        setGameId(id);
        setCategoryId("");
        setLeaderboard([]);
        setSearchParams(id ? { gameId: id } : {});

        if (!id) {
            setCategories([]);
            return;
        }

        try {
            const response = await getCategoriesByGame(id);
            setCategories(response.data);
        } catch (err) {
            console.error(err);
        }
    }

    async function selectCategory(id) {
        setCategoryId(id);
        if (!id) {
            setLeaderboard([]);
            setSearchParams(gameId ? { gameId } : {});
            return;
        }

        setSearchParams({ gameId, categoryId: id });

        try {
            setLoading(true);
            const response = await getLeaderboard(gameId, id);
            setLeaderboard(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    return (
        <Layout>
            <PageHeader
                title="Leaderboards"
                subtitle="Compare verified times, view top records, and inspect run proofs."
                action={
                    !isGuest() && (
                        <Link
                            to="/submit-run"
                            className="inline-flex items-center justify-center h-[40px] px-4 rounded-[8px] bg-[#FFFFFF] hover:bg-[#E4E4E7] text-[#000000] text-[14px] font-medium transition-colors"
                        >
                            Submit Run
                        </Link>
                    )
                }
            />

            <div className="surface-panel p-4 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[14px] font-medium text-[#FFFFFF]">
                            Select Game
                        </label>
                        <select
                            className="input"
                            value={gameId}
                            onChange={(e) => selectGame(e.target.value)}
                        >
                            <option value="">Choose a game...</option>
                            {games.map((game) => (
                                <option key={game.game_id} value={game.game_id}>
                                    {game.title}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-[14px] font-medium text-[#FFFFFF]">
                            Select Category
                        </label>
                        <select
                            className="input"
                            value={categoryId}
                            onChange={(e) => selectCategory(e.target.value)}
                            disabled={!gameId}
                        >
                            <option value="">Choose a category...</option>
                            {categories.map((cat) => (
                                <option key={cat.category_id} value={cat.category_id}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {loading ? (
                <Loading label="Loading leaderboard..." />
            ) : !gameId || !categoryId ? (
                <EmptyState
                    title="Select a Game and Category"
                    description="Choose a game and run category above to display verified speedrun rankings."
                />
            ) : leaderboard.length === 0 ? (
                <EmptyState
                    title="No Verified Runs Yet"
                    description="Be the first runner to submit an official time for this category."
                    action={
                        !isGuest() && (
                            <Link
                                to="/submit-run"
                                className="inline-flex items-center justify-center h-[40px] px-4 rounded-[8px] bg-[#FFFFFF] hover:bg-[#E4E4E7] text-[#000000] text-[14px] font-medium transition-colors"
                            >
                                Submit First Run
                            </Link>
                        )
                    }
                />
            ) : (
                <>
                    <LeaderboardPodium leaderboard={leaderboard} />

                    <div className="surface-card overflow-hidden">
                        <div className="overflow-x-auto">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Rank</th>
                                        <th>Runner</th>
                                        <th>Time</th>
                                        <th>Country</th>
                                        <th className="text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {leaderboard.map((run, index) => (
                                        <tr key={run.run_id}>
                                            <td className={`font-semibold whitespace-nowrap ${index === 0 ? "text-[#33BFFF]" : "text-[#FFFFFF]"}`}>
                                                #{index + 1}
                                            </td>
                                            <td className="font-medium text-[#FFFFFF]">
                                                {run.user?.username || "Anonymous"}
                                            </td>
                                            <td className="font-mono font-medium text-[#FFFFFF]">
                                                {run.formattedTime || formatDuration(run.time_seconds)}
                                            </td>
                                            <td className="text-[#A1A1AA]">
                                                {run.user?.country || "Global"}
                                            </td>
                                            <td className="text-right">
                                                <div className="flex justify-end items-center gap-3 text-[13px]">
                                                    {run.video_url && (
                                                        <a
                                                            href={run.video_url}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                            className="font-medium text-[#33BFFF] hover:underline"
                                                        >
                                                            Watch
                                                        </a>
                                                    )}
                                                    <Link
                                                        to={`/runs/${run.run_id}`}
                                                        className="inline-flex items-center h-8 px-3 rounded-[4px] bg-[#1A1A20] border border-[#374151] hover:border-[#33BFFF] text-[#FFFFFF] text-[13px] font-medium transition-colors"
                                                    >
                                                        Details
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </>
            )}
        </Layout>
    );
}

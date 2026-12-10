import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Layout from "../components/Layout";
import PageHeader from "../components/ui/PageHeader";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Loading from "../components/ui/Loading";
import EmptyState from "../components/ui/EmptyState";

import { getGames } from "../services/games";
import { getCategoriesByGame } from "../services/categories";
import { approveRun, getAdminRuns, rejectRun } from "../services/runs";
import { formatDuration } from "../utils/format";

export default function Admin() {
    const [runs, setRuns] = useState([]);
    const [games, setGames] = useState([]);
    const [categories, setCategories] = useState([]);
    const [gameId, setGameId] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [status, setStatus] = useState("PENDING");
    const [loading, setLoading] = useState(true);
    const [feedback, setFeedback] = useState(null);

    const loadRuns = useCallback(async () => {
        try {
            setLoading(true);
            const response = await getAdminRuns(
                status || undefined,
                gameId || undefined,
                categoryId || undefined
            );
            setRuns(response.data);
        } catch (err) {
            console.error(err);
            setFeedback({ type: "error", text: "Failed to load run submissions." });
        } finally {
            setLoading(false);
        }
    }, [status, gameId, categoryId]);

    useEffect(() => {
        let active = true;

        async function fetchGames() {
            try {
                const response = await getGames();
                if (active) {
                    setGames(response.data);
                }
            } catch (err) {
                console.error(err);
            }
        }

        fetchGames();
        return () => {
            active = false;
        };
    }, []);

    useEffect(() => {
        let active = true;

        async function fetchFilteredRuns() {
            try {
                const response = await getAdminRuns(
                    status || undefined,
                    gameId || undefined,
                    categoryId || undefined
                );
                if (active) {
                    setRuns(response.data);
                }
            } catch (err) {
                console.error(err);
                if (active) {
                    setFeedback({ type: "error", text: "Failed to load run submissions." });
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        fetchFilteredRuns();
        return () => {
            active = false;
        };
    }, [status, gameId, categoryId]);

    async function loadCategories(gId) {
        if (!gId) {
            setCategories([]);
            return;
        }
        try {
            const response = await getCategoriesByGame(gId);
            setCategories(response.data);
        } catch (err) {
            console.error(err);
        }
    }

    async function approve(id) {
        if (!window.confirm("Approve this run?")) return;

        try {
            await approveRun(id);
            setFeedback({ type: "success", text: "Run approved successfully." });
            loadRuns();
        } catch (err) {
            setFeedback({
                type: "error",
                text: err.response?.data?.message || "Failed to approve run.",
            });
        }
    }

    async function reject(id) {
        if (!window.confirm("Reject this run?")) return;

        try {
            await rejectRun(id);
            setFeedback({ type: "success", text: "Run rejected successfully." });
            loadRuns();
        } catch (err) {
            setFeedback({
                type: "error",
                text: err.response?.data?.message || "Failed to reject run.",
            });
        }
    }

    function changeGame(id) {
        setLoading(true);
        setGameId(id);
        setCategoryId("");
        loadCategories(id);
    }

    return (
        <Layout>
            <PageHeader
                title="Admin Panel"
                subtitle="Review and moderate submitted speedruns to maintain leaderboard integrity."
            />

            {feedback && (
                <div
                    className={`mb-6 rounded-[8px] border px-4 py-3 text-[14px] flex items-center justify-between ${
                        feedback.type === "error"
                            ? "border-[#FF5A5F]/60 bg-[#FF5A5F]/15 text-[#FFFFFF]"
                            : "border-[#33BFFF]/60 bg-[#33BFFF]/15 text-[#FFFFFF]"
                    }`}
                >
                    <span>{feedback.text}</span>
                    <button
                        type="button"
                        onClick={() => setFeedback(null)}
                        className="text-xs font-medium text-[#A1A1AA] hover:text-[#FFFFFF] cursor-pointer"
                    >
                        Dismiss
                    </button>
                </div>
            )}

            <div className="surface-panel p-4 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[14px] font-medium text-[#FFFFFF]">
                            Status
                        </label>
                        <select
                            className="input"
                            value={status}
                            onChange={(e) => {
                                setLoading(true);
                                setStatus(e.target.value);
                            }}
                        >
                            <option value="PENDING">Pending</option>
                            <option value="APPROVED">Approved</option>
                            <option value="REJECTED">Rejected</option>
                        </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-[14px] font-medium text-[#FFFFFF]">
                            Game
                        </label>
                        <select
                            className="input"
                            value={gameId}
                            onChange={(e) => changeGame(e.target.value)}
                        >
                            <option value="">All Games</option>
                            {games.map((g) => (
                                <option key={g.game_id} value={g.game_id}>
                                    {g.title}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-[14px] font-medium text-[#FFFFFF]">
                            Category
                        </label>
                        <select
                            className="input"
                            value={categoryId}
                            onChange={(e) => {
                                setLoading(true);
                                setCategoryId(e.target.value);
                            }}
                            disabled={!gameId}
                        >
                            <option value="">All Categories</option>
                            {categories.map((c) => (
                                <option key={c.category_id} value={c.category_id}>
                                    {c.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {loading ? (
                <Loading label="Loading submissions..." />
            ) : runs.length === 0 ? (
                <EmptyState
                    title="No Submissions Found"
                    description="No speedrun submissions match your current filters."
                />
            ) : (
                <div className="surface-card overflow-hidden">
                    <div className="overflow-x-auto">
                        <table>
                            <thead>
                                <tr>
                                    <th>Runner</th>
                                    <th>Game</th>
                                    <th>Category</th>
                                    <th>Time</th>
                                    <th>Status</th>
                                    <th>Video</th>
                                    <th className="text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {runs.map((run) => (
                                    <tr key={run.run_id}>
                                        <td className="font-medium text-[#FFFFFF]">
                                            {run.user?.username || "Anonymous"}
                                        </td>
                                        <td className="text-[#FFFFFF]/90">{run.game.title}</td>
                                        <td className="text-[#A1A1AA]">{run.category.name}</td>
                                        <td className="font-mono font-medium text-[#FFFFFF]">
                                            {run.formattedTime || formatDuration(run.time_seconds)}
                                        </td>
                                        <td>
                                            <Badge
                                                color={
                                                    run.status === "APPROVED"
                                                        ? "primary"
                                                        : run.status === "PENDING"
                                                            ? "warning"
                                                            : "danger"
                                                }
                                            >
                                                {run.status}
                                            </Badge>
                                        </td>
                                        <td>
                                            {run.video_url ? (
                                                <a
                                                    href={run.video_url}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="text-[14px] font-medium text-[#33BFFF] hover:underline"
                                                >
                                                    Watch
                                                </a>
                                            ) : (
                                                <span className="text-[#A1A1AA]">-</span>
                                            )}
                                        </td>
                                        <td className="text-right">
                                            <div className="flex justify-end items-center gap-2 flex-wrap">
                                                <Link
                                                    to={`/runs/${run.run_id}`}
                                                    className="inline-flex items-center h-8 px-3 rounded-[4px] bg-[#1A1A20] border border-[#374151] hover:border-[#33BFFF] text-[#FFFFFF] text-[13px] font-medium transition-colors"
                                                >
                                                    Details
                                                </Link>

                                                {run.status === "PENDING" && (
                                                    <>
                                                        <Button
                                                            size="sm"
                                                            variant="primary"
                                                            onClick={() => approve(run.run_id)}
                                                        >
                                                            Approve
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            variant="danger"
                                                            onClick={() => reject(run.run_id)}
                                                        >
                                                            Reject
                                                        </Button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </Layout>
    );
}

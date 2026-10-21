import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import Layout from "../components/Layout";

import PageHeader from "../components/ui/PageHeader";

import Button from "../components/ui/Button";

import Badge from "../components/ui/Badge";

import { getGames } from "../services/games";

import { getCategoriesByGame } from "../services/categories";

import { getAdminRuns, approveRun, rejectRun } from "../services/runs";

export default function Admin() {

    const [runs, setRuns] = useState([]);

    const [games, setGames] = useState([]);

    const [categories, setCategories] = useState([]);

    const [gameId, setGameId] = useState("");

    const [categoryId, setCategoryId] = useState("");

    const [status, setStatus] = useState("PENDING");

    useEffect(() => {

        loadGames();

        loadRuns();

    }, [gameId, categoryId, status]);

    async function loadGames() {

        try {

            const response = await getGames();

            setGames(response.data);

        } catch (err) {

            console.log(err);

        }

    }

    async function loadCategories(gId) {

        if (!gId) {

            setCategories([]);

            return;

        }

        try {

            const response = await getCategoriesByGame(gId);

            setCategories(response.data);

        } catch (err) {

            console.log(err);

        }

    }

    async function loadRuns() {

        try {

            const response = await getAdminRuns({

                game_id: gameId || undefined,

                category_id: categoryId || undefined,

                status: status || undefined,

            });

            setRuns(response.data);

        } catch (err) {

            console.log(err);

        }

    }

    async function approve(id) {

        if (confirm("Approve this run?")) {

            try {

                await approveRun(id);

                alert("Run Approved successfully!");

                loadRuns();

            } catch (err) {

                alert(err.response?.data?.message || "Failed to approve run");

            }

        }

    }

    async function reject(id) {

        if (confirm("Reject this run?")) {

            try {

                await rejectRun(id);

                alert("Run Rejected successfully!");

                loadRuns();

            } catch (err) {

                alert(err.response?.data?.message || "Failed to reject run");

            }

        }

    }

    function changeGame(id) {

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

            {/* Filter Section */}

            <div className="glass p-6 rounded-3xl mb-8">

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    <div className="flex flex-col gap-2">

                        <label className="text-sm font-semibold text-slate-300">Status</label>

                        <select

                            className="input"

                            value={status}

                            onChange={(e) => setStatus(e.target.value)}

                        >

                            <option value="PENDING">Pending</option>

                            <option value="APPROVED">Approved</option>

                            <option value="REJECTED">Rejected</option>

                        </select>

                    </div>

                    <div className="flex flex-col gap-2">

                        <label className="text-sm font-semibold text-slate-300">Game</label>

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

                    <div className="flex flex-col gap-2">

                        <label className="text-sm font-semibold text-slate-300">Category</label>

                        <select

                            className="input"

                            value={categoryId}

                            onChange={(e) => setCategoryId(e.target.value)}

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

            {/* Table or Empty State */}

            {runs.length === 0 ? (

                <div className="glass p-16 rounded-3xl text-center text-slate-400">

                    No submissions found matching filters.

                </div>

            ) : (

                <div className="glass p-6 rounded-3xl overflow-x-auto">

                    <table className="w-full">

                        <thead>

                            <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-xs">

                                <th className="py-4 text-left pl-4">Player</th>

                                <th className="text-left">Game</th>

                                <th className="text-left">Category</th>

                                <th className="text-left">Time</th>

                                <th className="text-left">Status</th>

                                <th className="text-left">Video</th>

                                <th className="text-right pr-4">Actions</th>

                            </tr>

                        </thead>

                        <tbody>

                            {runs.map((run) => (

                                <tr

                                    key={run.run_id}

                                    className="border-b border-slate-800/50 hover:bg-[#313338]/50"

                                >

                                    <td className="py-5 font-semibold text-white pl-4">

                                        {run.user?.username || "Anonymous"}

                                    </td>

                                    <td className="text-slate-300">{run.game.title}</td>

                                    <td className="text-slate-300">{run.category.name}</td>

                                    <td className="font-mono text-[#8EA1FF] font-semibold">

                                        {run.formattedTime}

                                    </td>

                                    <td>

                                        <Badge

                                            color={

                                                run.status === "APPROVED"

                                                    ? "success"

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

                                                className="text-[#5865F2] hover:underline font-semibold"

                                            >

                                                Watch

                                            </a>

                                        ) : (

                                            <span className="text-slate-500">-</span>

                                        )}

                                    </td>

                                    <td className="text-right pr-4">

                                        <div className="flex justify-end gap-2 flex-wrap">

                                            <Link

                                                to={`/runs/${run.run_id}`}

                                                className="secondary-btn py-2 px-4 text-sm font-semibold inline-block hover:border-[#5865F2]/45"

                                            >

                                                Details

                                            </Link>

                                            {run.status === "PENDING" && (

                                                <>

                                                    <Button

                                                        variant="success"

                                                        className="py-2 px-4 text-sm font-semibold"

                                                        onClick={() => approve(run.run_id)}

                                                    >

                                                        Approve

                                                    </Button>

                                                    <Button

                                                        variant="danger"

                                                        className="py-2 px-4 text-sm font-semibold"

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

            )}

        </Layout>

    );

}
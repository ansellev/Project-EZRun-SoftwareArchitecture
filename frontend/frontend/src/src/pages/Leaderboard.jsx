import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import Layout from "../components/Layout";

import PageHeader from "../components/ui/PageHeader";

import { getGames } from "../services/games";

import { getCategoriesByGame } from "../services/categories";

import { getLeaderboard } from "../services/runs";

import LeaderboardCard from "../components/LeaderboardCard";

import Loading from "../components/ui/Loading";

import EmptyState from "../components/ui/EmptyState";

export default function Leaderboard() {

    const [games, setGames] = useState([]);

    const [categories, setCategories] = useState([]);

    const [leaderboard, setLeaderboard] = useState([]);

    const [gameId, setGameId] = useState("");

    const [categoryId, setCategoryId] = useState("");

    const [loading,setLoading]=useState(false);

    useEffect(() => {

        loadGames();

    }, []);

    async function loadGames() {

        try {

            const response = await getGames();

            setGames(response.data);

        } catch (err) {

            console.log(err);

        }

    }

    async function selectGame(id) {

        setGameId(id);

        setCategoryId("");

        setLeaderboard([]);

        if (!id) {

            setCategories([]);

            return;

        }

        try {

            const response = await getCategoriesByGame(id);

            setCategories(response.data);

        } catch (err) {

            console.log(err);

        }

    }

    async function selectCategory(id){

setCategoryId(id);

try{

setLoading(true);

const response=

await getLeaderboard(

gameId,

id

);

setLeaderboard(response.data);

}

finally{

setLoading(false);

}

}

    return (

        <Layout>

            <PageHeader

                title="Leaderboards"

                subtitle="Compare speeds, view records, and watch runs from across the world."

            />

            {/* SELECTION GRID */}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">

                <div className="flex flex-col gap-2">

                    <label className="text-sm font-semibold text-slate-300">Select Game</label>

                    <select

                        className="input"

                        value={gameId}

                        onChange={(e) => selectGame(e.target.value)}

                    >

                        <option value="">Select Game</option>

                        {games.map((game) => (

                            <option key={game.game_id} value={game.game_id}>

                                {game.title}

                            </option>

                        ))}

                    </select>

                </div>

                <div className="flex flex-col gap-2">

                    <label className="text-sm font-semibold text-slate-300">Select Category</label>

                    <select

                        className="input"

                        value={categoryId}

                        onChange={(e) => selectCategory(e.target.value)}

                        disabled={!gameId}

                    >

                        <option value="">Select Category</option>

                        {categories.map((cat) => (

                            <option key={cat.category_id} value={cat.category_id}>

                                {cat.name}

                            </option>

                        ))}

                    </select>

                </div>

            </div>

            {/* TABLE */}

            <div className="glass p-6 rounded-3xl overflow-x-auto">

                <table className="w-full">

                    <thead>

                        <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-xs">

                            <th className="py-4 text-left pl-4">Rank</th>

                            <th className="text-left">Player</th>

                            <th className="text-left">Time</th>

                            <th className="text-left">Platform</th>

                            <th className="text-left">Country</th>

                            <th className="text-right pr-4">Link</th>

                        </tr>

                    </thead>

                    <tbody>

                        {leaderboard.length > 0 ? (

                            leaderboard.map((run, index) => (

                                <tr

                                    key={run.run_id}

                                    className="border-b border-slate-800/50 hover:bg-[#313338]/50"

                                >

                                    <td className="py-5 font-bold text-white pl-4 text-lg">

                                        {index === 0 ? "🥇 1" : index === 1 ? "🥈 2" : index === 2 ? "🥉 3" : `#${index + 1}`}

                                    </td>

                                    <td className="font-semibold text-slate-200">

                                        {run.user?.username || "Anonymous"}

                                    </td>

                                    <td className="font-mono text-[#8EA1FF] font-semibold">

                                        {run.formattedTime}

                                    </td>

                                    <td className="text-slate-300">{run.platform}</td>

                                    <td className="text-slate-400">🏁 {run.user?.country || "Global"}</td>

                                    <td className="text-right pr-4">

                                        <div className="flex justify-end gap-4 text-sm">

                                            {run.video_url && (

                                                <a

                                                    href={run.video_url}

                                                    target="_blank"

                                                    rel="noreferrer"

                                                    className="text-[#5865F2] hover:underline font-semibold"

                                                >

                                                    Watch

                                                </a>

                                            )}

                                            <Link

                                                to={`/runs/${run.run_id}`}

                                                className="text-pink-400 hover:underline font-semibold"

                                            >

                                                Details

                                            </Link>

                                        </div>

                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>

                                <td colSpan="6" className="py-12 text-center text-slate-400">

                                    {gameId && categoryId

                                        ? "No runs found for this category yet. Be the first to submit!"

                                        : "Select a game and category to display the leaderboard."}

                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </Layout>

    );

}
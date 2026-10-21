import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import Layout from "../components/Layout";

import PageHeader from "../components/ui/PageHeader";

import Badge from "../components/ui/Badge";

import { getProfile } from "../services/users";

export default function Profile() {

    const [profile, setProfile] = useState(null);

    useEffect(() => {

        loadProfile();

    }, []);

    async function loadProfile() {

    try {

        const userId = localStorage.getItem("userId");

        if (!userId) {

            console.log("User ID not found");

            return;

        }

        const response = await getProfile(userId);

        setProfile(response.data);

    }

    catch (err) {

        console.log(err);

    }

}

    if (!profile) {

        return (

            <Layout>

                <div className="flex justify-center items-center py-20 text-slate-400">

                    Loading profile data...

                </div>

            </Layout>

        );

    }

    const user = profile.user;

    const stats = profile.statistics;

    return (

        <Layout>

            <PageHeader

                title="My Profile"

                subtitle="Manage your personal information and check your performance stats."

            />

            {/* Profile Info Cards */}

            <div className="glass p-8 rounded-3xl mb-8">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                    <div>

                        <span className="text-xs uppercase tracking-wider text-slate-500 font-bold block mb-1">

                            Username

                        </span>

                        <p className="text-2xl font-bold text-white">{user.username}</p>

                    </div>

                    <div>

                        <span className="text-xs uppercase tracking-wider text-slate-500 font-bold block mb-1">

                            Email Address

                        </span>

                        <p className="text-2xl font-bold text-white">{user.email}</p>

                    </div>

                    <div>

                        <span className="text-xs uppercase tracking-wider text-slate-500 font-bold block mb-1">

                            Country / Region

                        </span>

                        <p className="text-2xl font-bold text-white">🏁 {user.country || "Global"}</p>

                    </div>

                    <div>

                        <span className="text-xs uppercase tracking-wider text-slate-500 font-bold block mb-1">

                            Account Role

                        </span>

                        <p className="text-2xl font-bold text-[#8EA1FF]">{user.role}</p>

                    </div>

                    <div>

                        <span className="text-xs uppercase tracking-wider text-slate-500 font-bold block mb-1">

                            Joined Since

                        </span>

                        <p className="text-2xl font-bold text-white">

                            {new Date(user.created_at).toLocaleDateString(undefined, {

                                year: "numeric",

                                month: "long",

                                day: "numeric",

                            })}

                        </p>

                    </div>

                </div>

            </div>

            {/* Stats Cards */}

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5 mb-10">

                <div className="glass p-5 rounded-2xl text-center hover:border-[#5865F2]/45 transition duration-200">

                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">

                        Total Runs

                    </span>

                    <p className="text-4xl font-extrabold text-[#5865F2]">{stats.totalRuns}</p>

                </div>

                <div className="glass p-5 rounded-2xl text-center hover:border-emerald-500/40 transition duration-200">

                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">

                        Approved

                    </span>

                    <p className="text-4xl font-extrabold text-emerald-400">{stats.approvedRuns}</p>

                </div>

                <div className="glass p-5 rounded-2xl text-center hover:border-yellow-500/40 transition duration-200">

                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">

                        Pending

                    </span>

                    <p className="text-4xl font-extrabold text-yellow-400">{stats.pendingRuns}</p>

                </div>

                <div className="glass p-5 rounded-2xl text-center hover:border-red-500/40 transition duration-200">

                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">

                        Rejected

                    </span>

                    <p className="text-4xl font-extrabold text-red-400">{stats.rejectedRuns}</p>

                </div>

                <div className="glass p-5 rounded-2xl text-center hover:border-purple-500/40 transition duration-200">

                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">

                        Comments

                    </span>

                    <p className="text-4xl font-extrabold text-purple-400">{stats.totalComments}</p>

                </div>

                <div className="glass p-5 rounded-2xl text-center hover:border-pink-500/40 transition duration-200">

                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">

                        Best Record

                    </span>

                    {stats.bestRun ? (

                        <div>

                            <p className="text-xs font-medium text-slate-300 truncate mt-1">

                                {stats.bestRun.game.title}

                            </p>

                            <p className="text-2xl font-black text-pink-400 mt-1">

                                {stats.bestRun.time_seconds}s

                            </p>

                        </div>

                    ) : (

                        <p className="text-sm font-semibold text-slate-500 mt-2">None</p>

                    )}

                </div>

            </div>

            {/* Run History */}

            <div className="glass p-6 rounded-3xl overflow-hidden mb-10">

                <h2 className="text-2xl font-bold text-white mb-6">

                    Speedrun History

                </h2>

                <div className="overflow-x-auto">

                    <table className="w-full">

                        <thead>

                            <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-xs">

                                <th className="py-4 text-left pl-4">Game</th>

                                <th className="text-left">Category</th>

                                <th className="text-left">Time</th>

                                <th className="text-left">Status</th>

                                <th className="text-left">Submitted Date</th>

                                <th className="text-right pr-4">Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            {profile.history.length === 0 ? (

                                <tr>

                                    <td colSpan="6" className="py-12 text-center text-slate-500">

                                        You have not submitted any runs yet.

                                    </td>

                                </tr>

                            ) : (

                                profile.history.map((run) => (

                                    <tr

                                        key={run.run_id}

                                        className="border-b border-slate-800/50 hover:bg-[#313338]/50"

                                    >

                                        <td className="py-4 font-semibold text-white pl-4">

                                            {run.game.title}

                                        </td>

                                        <td className="text-slate-300">{run.category.name}</td>

                                        <td className="font-mono text-[#8EA1FF] font-semibold">

                                            {run.time_seconds}s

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

                                        <td className="text-slate-400">

                                            {new Date(run.created_at).toLocaleDateString()}

                                        </td>

                                        <td className="text-right pr-4">

                                            <Link

                                                to={`/runs/${run.run_id}`}

                                                className="secondary-btn inline-block py-2 px-4 text-sm font-semibold hover:border-[#5865F2]/40"

                                            >

                                                View Detail

                                            </Link>

                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </Layout>

    );

}
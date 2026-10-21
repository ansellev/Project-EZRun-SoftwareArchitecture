import { useEffect, useState } from "react";
import {
    FaGamepad,
    FaTrophy,
    FaUsers,
    FaCheckCircle,
    FaClock,
    FaUpload,
    FaChartLine,
    FaLayerGroup,
} from "react-icons/fa";

import Layout from "../components/Layout";
import StatCard from "../components/StatCard";
import DashboardHero from "../components/DashboardHero";
import QuickAccessCard from "../components/QuickAccessCard";

import { getDashboardStats } from "../services/runs";
import { isGuest } from "../utils/auth";

export default function Dashboard() {

    const [stats, setStats] = useState({

        totalGames: 0,
        totalRuns: 0,
        approvedRuns: 0,
        pendingRuns: 0,
        totalUsers: 0,

    });

    useEffect(() => {

        loadStats();

    }, []);

    async function loadStats() {

        try {

            const response = await getDashboardStats();

            setStats(response.data);

        }

        catch (err) {

            console.log(err);

        }

    }

    return (

        <Layout>

            {/* ================= HERO ================= */}

            <DashboardHero />

            {/* ================= STATISTICS ================= */}

            <section className="mt-14">

                <div className="flex justify-between items-center mb-8">

                    <div>

                        <h2 className="text-4xl font-bold">

                            Dashboard Statistics

                        </h2>

                        <p className="text-slate-400 mt-2">

                            Overview data dari seluruh aktivitas EZRUN.

                        </p>

                    </div>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-6">

                    <StatCard

                        title="Games"

                        value={stats.totalGames}

                        subtitle="Registered Games"

                        icon={<FaGamepad />}

                        color="text-[#5865F2]"

                    />

                    <StatCard

                        title="Runs"

                        value={stats.totalRuns}

                        subtitle="Total Submitted"

                        icon={<FaChartLine />}

                        color="text-pink-400"

                    />

                    <StatCard

                        title="Approved"

                        value={stats.approvedRuns}

                        subtitle="Verified Runs"

                        icon={<FaCheckCircle />}

                        color="text-green-400"

                    />

                    <StatCard

                        title="Pending"

                        value={stats.pendingRuns}

                        subtitle="Waiting Approval"

                        icon={<FaClock />}

                        color="text-yellow-400"

                    />

                    <StatCard

                        title="Players"

                        value={stats.totalUsers}

                        subtitle="Registered Users"

                        icon={<FaUsers />}

                        color="text-purple-400"

                    />

                </div>

            </section>

            {/* ================= CONTENT ================= */}

            <section className="grid lg:grid-cols-2 gap-8 mt-14">

                {/* QUICK ACCESS */}

                <div className="glass p-8 rounded-3xl">

                    <h2 className="text-3xl font-bold mb-8">

                        ⚡ Quick Access

                    </h2>

                    <div className="space-y-5">

                        <QuickAccessCard

                            to="/games"

                            title="Browse Games"

                            description="Lihat seluruh game speedrun."

                            icon={<FaGamepad />}

                            color="bg-[#5865F2]/10 text-[#5865F2]"

                        />

                        <QuickAccessCard

                            to="/categories"

                            title="Categories"

                            description="Lihat seluruh kategori speedrun."

                            icon={<FaLayerGroup />}

                            color="bg-purple-500/10 text-purple-400"

                        />

                        <QuickAccessCard

                            to="/leaderboard"

                            title="Leaderboard"

                            description="Lihat ranking tercepat."

                            icon={<FaTrophy />}

                            color="bg-yellow-500/10 text-yellow-400"

                        />

                        {

                            !isGuest()

                            &&

                            <QuickAccessCard

                                to="/submit-run"

                                title="Submit Run"

                                description="Submit speedrun baru."

                                icon={<FaUpload />}

                                color="bg-green-500/10 text-green-400"

                            />

                        }

                    </div>

                </div>

                {/* ABOUT */}

                <div className="glass p-8 rounded-3xl">

                    <h2 className="text-3xl font-bold mb-8">

                        🚀 About EZRUN

                    </h2>

                    <p className="text-slate-300 leading-8">

                        EZRUN merupakan platform modern untuk komunitas
                        speedrunner dalam mengelola leaderboard,
                        submit run, approval run,
                        serta berdiskusi melalui komentar.

                    </p>

                    <div className="mt-8">

                        <h3 className="font-semibold text-[#5865F2] mb-4">

                            Technology Stack

                        </h3>

                        <div className="flex flex-wrap gap-3">

                            <span className="px-4 py-2 rounded-full bg-[#5865F2]/10 text-[#8EA1FF]">

                                React

                            </span>

                            <span className="px-4 py-2 rounded-full bg-[#5865F2]/10 text-[#8EA1FF]">

                                Vite

                            </span>

                            <span className="px-4 py-2 rounded-full bg-green-500/10 text-green-400">

                                NestJS

                            </span>

                            <span className="px-4 py-2 rounded-full bg-purple-500/10 text-purple-400">

                                Prisma ORM

                            </span>

                            <span className="px-4 py-2 rounded-full bg-pink-500/10 text-pink-400">

                                PostgreSQL

                            </span>

                            <span className="px-4 py-2 rounded-full bg-yellow-500/10 text-yellow-400">

                                Tailwind CSS

                            </span>

                        </div>

                    </div>

                    <div className="mt-10">

                        <h3 className="font-semibold text-[#5865F2] mb-4">

                            Features

                        </h3>

                        <ul className="space-y-3 text-slate-300">

                            <li>✅ Submit Speedrun</li>

                            <li>✅ Leaderboard</li>

                            <li>✅ Approval System</li>

                            <li>✅ Admin Panel</li>

                            <li>✅ Comment System</li>

                            <li>✅ User Profile</li>

                        </ul>

                    </div>

                </div>

            </section>

        </Layout>

    );

}
import { useEffect, useState } from "react";
import {
    FaChartLine,
    FaCheckCircle,
    FaClock,
    FaGamepad,
    FaLayerGroup,
    FaTrophy,
    FaUpload,
    FaUsers,
} from "react-icons/fa";

import Layout from "../components/Layout";
import StatCard from "../components/StatCard";
import DashboardHero from "../components/DashboardHero";
import QuickAccessCard from "../components/QuickAccessCard";
import SectionTitle from "../components/ui/SectionTitle";
import Badge from "../components/ui/Badge";

import { getDashboardStats, getRuns } from "../services/runs";
import { getGames } from "../services/games";
import { isGuest } from "../utils/auth";

const techStack = [
    "React",
    "Vite",
    "Tailwind CSS",
    "NestJS",
    "Prisma ORM",
    "MySQL",
];

const features = [
    "Submit speedruns with video proof",
    "Live game & category leaderboards",
    "Moderator approval workflow",
    "Admin management panel",
    "Run discussion comments",
    "Personal runner profile & stats",
];

export default function Dashboard() {
    const [stats, setStats] = useState({
        totalGames: 0,
        totalRuns: 0,
        approvedRuns: 0,
        pendingRuns: 0,
        totalUsers: 0,
    });
    const [runs, setRuns] = useState([]);
    const [games, setGames] = useState([]);
    const [loadingData, setLoadingData] = useState(true);

    useEffect(() => {
        let active = true;

        async function fetchDashboard() {
            try {
                const [statsRes, runsRes, gamesRes] = await Promise.all([
                    getDashboardStats(),
                    getRuns(1, 50),
                    getGames(),
                ]);

                if (active) {
                    setStats(statsRes.data);
                    setRuns(runsRes.data || []);
                    setGames(gamesRes.data || []);
                }
            } catch (err) {
                console.error(err);
            } finally {
                if (active) {
                    setLoadingData(false);
                }
            }
        }

        fetchDashboard();
        return () => {
            active = false;
        };
    }, []);

    return (
        <Layout>
            <DashboardHero runs={runs} games={games} loading={loadingData} />

            {/* STATISTICS */}
            <section className="mt-10">
                <SectionTitle subtitle="Live counts across games, submissions, and registered runners.">
                    Platform Statistics
                </SectionTitle>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                    <StatCard
                        title="Games"
                        value={stats.totalGames}
                        subtitle="Supported titles"
                        icon={<FaGamepad />}
                    />
                    <StatCard
                        title="Total Runs"
                        value={stats.totalRuns}
                        subtitle="All submissions"
                        icon={<FaChartLine />}
                    />
                    <StatCard
                        title="Approved"
                        value={stats.approvedRuns}
                        subtitle="Verified records"
                        icon={<FaCheckCircle />}
                        accentClass="text-[#33BFFF]"
                    />
                    <StatCard
                        title="Pending"
                        value={stats.pendingRuns}
                        subtitle="Waiting review"
                        icon={<FaClock />}
                        accentClass="text-[#FBBF24]"
                    />
                    <StatCard
                        title="Runners"
                        value={stats.totalUsers}
                        subtitle="Registered accounts"
                        icon={<FaUsers />}
                    />
                </div>
            </section>

            {/* QUICK ACCESS & ABOUT */}
            <section className="grid lg:grid-cols-2 gap-6 mt-10">
                <div className="surface-panel p-5">
                    <h2 className="text-[20px] font-semibold text-[#FFFFFF] mb-4">
                        Quick Access
                    </h2>

                    <div className="space-y-3">
                        <QuickAccessCard
                            to="/games"
                            title="Browse Games"
                            description="Explore all supported speedrun titles."
                            icon={<FaGamepad />}
                        />
                        <QuickAccessCard
                            to="/categories"
                            title="Categories"
                            description="Check categories across available games."
                            icon={<FaLayerGroup />}
                        />
                        <QuickAccessCard
                            to="/leaderboard"
                            title="Leaderboards"
                            description="View verified rankings and fastest runs."
                            icon={<FaTrophy />}
                        />
                        {!isGuest() && (
                            <QuickAccessCard
                                to="/submit-run"
                                title="Submit Run"
                                description="Send a new attempt for moderator verification."
                                icon={<FaUpload />}
                            />
                        )}
                    </div>
                </div>

                <div className="surface-panel p-5 flex flex-col justify-between gap-6">
                    <div>
                        <h2 className="text-[20px] font-semibold text-[#FFFFFF] mb-2">
                            About EZRUN
                        </h2>
                        <p className="text-[14px] leading-[22px] text-[#A1A1AA]">
                            EZRUN is a streamlined speedrunning hub built for managing
                            game leaderboards, verifying video submissions, and discussing
                            strategies with the community.
                        </p>

                        <div className="mt-5">
                            <h3 className="text-[12px] font-medium text-[#A1A1AA] mb-3">
                                Core Features
                            </h3>
                            <ul className="grid sm:grid-cols-2 gap-2.5">
                                {features.map((item) => (
                                    <li
                                        key={item}
                                        className="flex items-center gap-2 text-[14px] text-[#FFFFFF]"
                                    >
                                        <FaCheckCircle className="text-[#33BFFF] shrink-0 text-xs" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="pt-4 border-t border-[#374151]">
                        <h3 className="text-[12px] font-medium text-[#A1A1AA] mb-2.5">
                            Technology Stack
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {techStack.map((tech) => (
                                <Badge key={tech} color="muted" className="bg-[#101014]">
                                    {tech}
                                </Badge>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}

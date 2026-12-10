import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Layout from "../components/Layout";
import PageHeader from "../components/ui/PageHeader";
import Badge from "../components/ui/Badge";
import Loading from "../components/ui/Loading";
import EmptyState from "../components/ui/EmptyState";

import { getProfile } from "../services/users";
import { formatDuration } from "../utils/format";

export default function Profile() {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        async function fetchProfile() {
            try {
                const userId = localStorage.getItem("userId");
                if (!userId) {
                    if (active) setError("User session not found. Please sign in again.");
                    return;
                }

                const response = await getProfile(userId);
                if (active) {
                    setProfile(response.data);
                }
            } catch (err) {
                console.error(err);
                if (active) {
                    setError("Unable to load profile data.");
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        fetchProfile();
        return () => {
            active = false;
        };
    }, []);

    if (loading) {
        return (
            <Layout>
                <Loading label="Loading profile data..." />
            </Layout>
        );
    }

    if (error || !profile) {
        return (
            <Layout>
                <EmptyState
                    title="Profile Unavailable"
                    description={error || "We could not load your runner profile."}
                />
            </Layout>
        );
    }

    const user = profile.user;
    const stats = profile.statistics;

    return (
        <Layout>
            <PageHeader
                title="My Profile"
                subtitle="View your runner details, personal statistics, and run submission history."
                action={
                    <Link
                        to="/submit-run"
                        className="inline-flex items-center justify-center h-[40px] px-4 rounded-[8px] bg-[#FFFFFF] hover:bg-[#E4E4E7] text-[#000000] text-[14px] font-medium transition-colors"
                    >
                        Submit Run
                    </Link>
                }
            />

            {/* PROFILE HEADER */}
            <div className="surface-panel p-6 mb-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-5 border-b border-[#374151]">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full bg-[#33BFFF] flex items-center justify-center text-[20px] font-bold text-[#000000] shrink-0">
                            {user.username.charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                                <h2 className="text-[24px] font-bold text-[#FFFFFF] truncate">
                                    {user.username}
                                </h2>
                                <Badge color="primary">{user.role}</Badge>
                            </div>
                            <p className="text-[14px] text-[#A1A1AA] break-all mt-0.5">
                                {user.email}
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-6 text-[14px]">
                        <div>
                            <span className="text-[12px] text-[#A1A1AA] block">
                                Country
                            </span>
                            <span className="font-medium text-[#FFFFFF] mt-0.5 block">
                                {user.country || "Global"}
                            </span>
                        </div>
                        <div>
                            <span className="text-[12px] text-[#A1A1AA] block">
                                Joined
                            </span>
                            <span className="font-medium text-[#FFFFFF] mt-0.5 block">
                                {new Date(user.created_at).toLocaleDateString(undefined, {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                })}
                            </span>
                        </div>
                    </div>
                </div>

                {/* STATS GRID */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-5">
                    <div className="rounded-[8px] bg-[#101014] border border-[#374151] p-3.5">
                        <span className="text-[12px] text-[#A1A1AA] block">
                            Total Runs
                        </span>
                        <p className="text-[24px] font-bold text-[#FFFFFF] mt-1">
                            {stats.totalRuns}
                        </p>
                    </div>

                    <div className="rounded-[8px] bg-[#101014] border border-[#374151] p-3.5">
                        <span className="text-[12px] text-[#A1A1AA] block">
                            Approved
                        </span>
                        <p className="text-[24px] font-bold text-[#33BFFF] mt-1">
                            {stats.approvedRuns}
                        </p>
                    </div>

                    <div className="rounded-[8px] bg-[#101014] border border-[#374151] p-3.5">
                        <span className="text-[12px] text-[#A1A1AA] block">
                            Pending
                        </span>
                        <p className="text-[24px] font-bold text-[#FBBF24] mt-1">
                            {stats.pendingRuns}
                        </p>
                    </div>

                    <div className="rounded-[8px] bg-[#101014] border border-[#374151] p-3.5">
                        <span className="text-[12px] text-[#A1A1AA] block">
                            Rejected
                        </span>
                        <p className="text-[24px] font-bold text-[#FF5A5F] mt-1">
                            {stats.rejectedRuns}
                        </p>
                    </div>

                    <div className="rounded-[8px] bg-[#101014] border border-[#374151] p-3.5">
                        <span className="text-[12px] text-[#A1A1AA] block">
                            Comments
                        </span>
                        <p className="text-[24px] font-bold text-[#FFFFFF] mt-1">
                            {stats.totalComments}
                        </p>
                    </div>

                    <div className="rounded-[8px] bg-[#101014] border border-[#374151] p-3.5">
                        <span className="text-[12px] text-[#A1A1AA] block">
                            Best Record
                        </span>
                        {stats.bestRun ? (
                            <div className="mt-1">
                                <p className="text-[12px] text-[#A1A1AA] truncate">
                                    {stats.bestRun.game.title}
                                </p>
                                <p className="text-[18px] font-mono font-bold text-[#FFFFFF]">
                                    {formatDuration(stats.bestRun.time_seconds)}
                                </p>
                            </div>
                        ) : (
                            <p className="text-[14px] font-medium text-[#A1A1AA] mt-2">
                                None
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* RUN HISTORY */}
            <div className="surface-card overflow-hidden">
                <div className="px-5 py-4 border-b border-[#374151]">
                    <h2 className="text-[20px] font-semibold text-[#FFFFFF]">
                        Speedrun History
                    </h2>
                </div>

                {profile.history.length === 0 ? (
                    <div className="p-6">
                        <EmptyState
                            title="No Submissions Yet"
                            description="You haven't submitted any speedruns yet. Pick a game and submit your first attempt!"
                            action={
                                <Link
                                    to="/submit-run"
                                    className="inline-flex items-center justify-center h-[40px] px-4 rounded-[8px] bg-[#FFFFFF] hover:bg-[#E4E4E7] text-[#000000] text-[14px] font-medium transition-colors"
                                >
                                    Submit Run
                                </Link>
                            }
                        />
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table>
                            <thead>
                                <tr>
                                    <th>Game</th>
                                    <th>Category</th>
                                    <th>Time</th>
                                    <th>Status</th>
                                    <th>Submitted</th>
                                    <th className="text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {profile.history.map((run) => (
                                    <tr key={run.run_id}>
                                        <td className="font-medium text-[#FFFFFF]">
                                            {run.game.title}
                                        </td>
                                        <td className="text-[#A1A1AA]">
                                            {run.category.name}
                                        </td>
                                        <td className="font-mono font-medium text-[#FFFFFF]">
                                            {formatDuration(run.time_seconds)}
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
                                        <td className="text-[#A1A1AA]">
                                            {new Date(run.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="text-right">
                                            <Link
                                                to={`/runs/${run.run_id}`}
                                                className="inline-flex items-center h-8 px-3 rounded-[4px] bg-[#1A1A20] border border-[#374151] hover:border-[#33BFFF] text-[#FFFFFF] text-[13px] font-medium transition-colors"
                                            >
                                                View Detail
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </Layout>
    );
}

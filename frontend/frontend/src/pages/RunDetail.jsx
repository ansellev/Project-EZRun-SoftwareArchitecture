import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft, FaExternalLinkAlt } from "react-icons/fa";

import Layout from "../components/Layout";
import CommentForm from "../components/CommentForm";
import CommentList from "../components/CommentList";
import Badge from "../components/ui/Badge";
import Loading from "../components/ui/Loading";
import EmptyState from "../components/ui/EmptyState";

import { getRun } from "../services/runs";
import { createComment, getComments } from "../services/comments";
import { isGuest } from "../utils/auth";
import { formatDuration } from "../utils/format";

function convertYoutube(url) {
    if (!url) return "";

    const regExp = /^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);

    if (match && match[2].length === 11) {
        return `https://www.youtube.com/embed/${match[2]}`;
    }

    return url;
}

export default function RunDetail() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [run, setRun] = useState(null);
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [commentError, setCommentError] = useState("");

    const loadComments = useCallback(async () => {
        try {
            const response = await getComments(id);
            setComments(response.data);
        } catch (err) {
            console.error(err);
        }
    }, [id]);

    useEffect(() => {
        let active = true;

        async function fetchData() {
            try {
                setLoading(true);
                const [runRes, commentsRes] = await Promise.all([
                    getRun(id),
                    getComments(id),
                ]);

                if (active) {
                    setRun(runRes.data);
                    setComments(commentsRes.data);
                }
            } catch (err) {
                console.error(err);
                if (active) {
                    setRun(null);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        fetchData();
        return () => {
            active = false;
        };
    }, [id]);

    async function submitComment(data) {
        setCommentError("");
        try {
            await createComment({
                runId: id,
                content: data.content,
            });
            await loadComments();
        } catch (err) {
            const msg = err.response?.data?.message;
            setCommentError(
                Array.isArray(msg) ? msg.join(", ") : msg || "Failed to post comment."
            );
        }
    }

    if (loading) {
        return (
            <Layout>
                <Loading label="Loading run details..." />
            </Layout>
        );
    }

    if (!run) {
        return (
            <Layout>
                <div className="max-w-4xl mx-auto">
                    <EmptyState
                        title="Run Not Found"
                        description="This speedrun record may have been removed or the link is invalid."
                    />
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="max-w-4xl mx-auto">
                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="mb-6 inline-flex items-center gap-2 h-9 px-3.5 rounded-[4px] bg-[#1A1A20] hover:border-[#33BFFF] border border-[#374151] text-[13px] font-medium text-[#FFFFFF] transition-colors cursor-pointer"
                >
                    <FaArrowLeft className="text-[11px]" />
                    <span>Back</span>
                </button>

                <div className="surface-panel p-6 mb-6">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4 pb-5 border-b border-[#374151]">
                        <div>
                            <h1 className="text-[28px] sm:text-[32px] font-bold leading-[38px] text-[#FFFFFF]">
                                {run.game.title}
                            </h1>
                            <p className="text-[16px] mt-1 text-[#A1A1AA] font-medium">
                                {run.category.name}
                            </p>
                        </div>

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
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 mt-5">
                        <div className="rounded-[8px] bg-[#101014] border border-[#374151] p-3.5">
                            <span className="text-[12px] text-[#A1A1AA]">
                                Runner
                            </span>
                            <p className="text-[15px] font-semibold text-[#FFFFFF] mt-1 truncate">
                                {run.user.username}
                            </p>
                        </div>

                        <div className="rounded-[8px] bg-[#101014] border border-[#374151] p-3.5">
                            <span className="text-[12px] text-[#A1A1AA]">
                                Country
                            </span>
                            <p className="text-[15px] font-semibold text-[#FFFFFF] mt-1">
                                {run.user.country || "Global"}
                            </p>
                        </div>

                        <div className="rounded-[8px] bg-[#101014] border border-[#374151] p-3.5">
                            <span className="text-[12px] text-[#A1A1AA]">
                                Timing Record
                            </span>
                            <p className="text-[16px] font-bold font-mono text-[#33BFFF] mt-1">
                                {run.formattedTime || formatDuration(run.time_seconds)}
                            </p>
                        </div>

                        <div className="rounded-[8px] bg-[#101014] border border-[#374151] p-3.5">
                            <span className="text-[12px] text-[#A1A1AA]">
                                Submitted
                            </span>
                            <p className="text-[15px] font-semibold text-[#FFFFFF] mt-1">
                                {new Date(run.created_at).toLocaleDateString()}
                            </p>
                        </div>
                    </div>

                    {run.description && (
                        <div className="mt-5 pt-5 border-t border-[#374151]">
                            <span className="text-[12px] text-[#A1A1AA]">
                                Description
                            </span>
                            <p className="text-[#FFFFFF]/90 mt-1.5 text-[14px] leading-[22px] whitespace-pre-wrap">
                                {run.description}
                            </p>
                        </div>
                    )}
                </div>

                {run.video_url && (
                    <div className="surface-panel p-6 mb-6">
                        <div className="flex items-center justify-between gap-4 mb-4">
                            <h2 className="text-[20px] font-semibold text-[#FFFFFF]">
                                Video Proof
                            </h2>

                            <a
                                href={run.video_url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 text-[14px] font-medium text-[#33BFFF] hover:underline"
                            >
                                <span>Open Video</span>
                                <FaExternalLinkAlt className="text-xs" />
                            </a>
                        </div>

                        <div className="aspect-video rounded-[8px] overflow-hidden bg-[#101014] border border-[#374151]">
                            <iframe
                                src={convertYoutube(run.video_url)}
                                title="Run Video"
                                className="w-full h-full"
                                allowFullScreen
                            />
                        </div>
                    </div>
                )}

                <div className="surface-panel p-6">
                    {commentError && (
                        <div className="mb-4 rounded-[8px] border border-[#FF5A5F]/60 bg-[#FF5A5F]/15 px-4 py-3 text-[14px] text-[#FFFFFF]">
                            {commentError}
                        </div>
                    )}

                    {!isGuest() ? (
                        <CommentForm runId={id} onSubmit={submitComment} />
                    ) : (
                        <p className="text-[14px] text-[#A1A1AA]">
                            Sign in to join the discussion on this speedrun.
                        </p>
                    )}

                    <CommentList comments={comments} refresh={loadComments} />
                </div>
            </div>
        </Layout>
    );
}

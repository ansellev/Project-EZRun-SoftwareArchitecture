import { useEffect, useState } from "react";

import { useNavigate, useParams, Link } from "react-router-dom";

import Layout from "../components/Layout";

import CommentForm from "../components/CommentForm";

import CommentList from "../components/CommentList";

import Badge from "../components/ui/Badge";

import Button from "../components/ui/Button";

import { getRun } from "../services/runs";

import {

    getComments,

    createComment,

} from "../services/comments";

export default function RunDetail() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [run, setRun] = useState(null);

    const [comments, setComments] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadRun();

        loadComments();

    }, [id]);

    async function loadRun() {

        try {

            const response = await getRun(id);

            setRun(response.data);

        } catch (err) {

            console.log(err);

            alert("Run not found.");

        } finally {

            setLoading(false);

        }

    }

    async function loadComments() {

        try {

            const response = await getComments(id);

            setComments(response.data);

        } catch (err) {

            console.log(err);

        }

    }

    async function submitComment(data) {

        try {

            await createComment({

                run_id: id,

                ...data,

            });

            loadComments();

        } catch (err) {

            alert(err.response?.data?.message || "Failed to post comment");

        }

    }

    function convertYoutube(url) {

        if (!url) return "";

        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;

        const match = url.match(regExp);

        if (match && match[2].length === 11) {

            return `https://www.youtube.com/embed/${match[2]}`;

        }

        return url;

    }

    if (loading) {

        return (

            <Layout>

                <div className="flex justify-center items-center py-20 text-slate-400">

                    Loading run details...

                </div>

            </Layout>

        );

    }

    if (!run) {

        return (

            <Layout>

                <div className="flex justify-center items-center py-20 text-slate-400">

                    Run not found.

                </div>

            </Layout>

        );

    }

    return (

        <Layout>

            <div className="max-w-4xl mx-auto">

                <button

                    onClick={() => navigate(-1)}

                    className="secondary-btn px-5 py-2.5 mb-6 text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"

                >

                    ← Back to List

                </button>

                {/* Main Card */}

                <div className="glass p-8 rounded-3xl mb-8">

                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4 pb-6 border-b border-slate-800">

                        <div>

                            <h1 className="text-4xl font-extrabold text-white tracking-tight">

                                {run.game.title}

                            </h1>

                            <h2 className="text-xl mt-2 text-slate-300 font-semibold">

                                {run.category.name}

                            </h2>

                        </div>

                        <div>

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

                        </div>

                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-8">

                        <div>

                            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">

                                Runner

                            </span>

                            <p className="text-lg font-semibold text-white mt-1">

                                {run.user.username}

                            </p>

                        </div>

                        <div>

                            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">

                                Country

                            </span>

                            <p className="text-lg font-semibold text-white mt-1">

                                🏁 {run.user.country || "Global"}

                            </p>

                        </div>

                        <div>

                            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">

                                Timing Record

                            </span>

                            <p className="text-lg font-black text-[#8EA1FF] mt-1 font-mono">

                                {run.formattedTime}

                            </p>

                        </div>

                        <div>

                            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">

                                Platform

                            </span>

                            <p className="text-lg font-semibold text-slate-300 mt-1">

                                {run.platform}

                            </p>

                        </div>

                    </div>

                    {run.description && (

                        <div className="mt-8 pt-6 border-t border-slate-800/60">

                            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">

                                Description

                            </span>

                            <p className="text-slate-300 mt-2 text-sm leading-relaxed whitespace-pre-wrap">

                                {run.description}

                            </p>

                        </div>

                    )}

                </div>

                {/* Video Proof */}

                {run.video_url && (

                    <div className="glass p-8 rounded-3xl mb-8">

                        <h2 className="text-2xl font-bold text-white mb-6">

                            Video Proof

                        </h2>

                        <div className="aspect-video rounded-2xl overflow-hidden bg-black/40 border border-slate-800">

                            <iframe

                                src={convertYoutube(run.video_url)}

                                title="Run Video"

                                className="w-full h-full"

                                allowFullScreen

                            />

                        </div>

                        <a

                            href={run.video_url}

                            target="_blank"

                            rel="noreferrer"

                            className="inline-block mt-5 text-[#5865F2] hover:underline font-semibold text-sm"

                        >

                            Open Video in YouTube ↗

                        </a>

                    </div>

                )}

                {/* Comments Section */}

                <div className="glass p-8 rounded-3xl mb-10">

                    <CommentForm runId={id} onSubmit={submitComment} />

                    <div className="mt-8">

                        <CommentList comments={comments} refresh={loadComments} />

                    </div>

                </div>

            </div>

        </Layout>

    );

}
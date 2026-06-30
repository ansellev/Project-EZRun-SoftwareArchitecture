import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Layout from "../components/Layout";
import CommentForm from "../components/CommentForm";
import CommentList from "../components/CommentList";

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

        }

        catch (err) {

            console.log(err);

            alert("Run not found.");

        }

    }

    async function loadComments() {

        try {

            const response = await getComments(id);

            setComments(response.data);

        }

        catch (err) {

            console.log(err);

        }

        finally {

            setLoading(false);

        }

    }

    async function submitComment(data) {

        try {

            await createComment(data);

            loadComments();

        }

        catch (err) {

            console.log(err);

            alert(

                err.response?.data?.message ||

                "Unable to create comment."

            );

        }

    }

    function convertYoutube(url) {

    if (!url) return "";

    if (url.includes("embed/")) {

        return url;

    }

    if (url.includes("youtu.be/")) {

        const id = url.split("youtu.be/")[1].split("?")[0];

        return `https://www.youtube.com/embed/${id}`;

    }

    if (url.includes("watch?v=")) {

        const id = url.split("watch?v=")[1].split("&")[0];

        return `https://www.youtube.com/embed/${id}`;

    }

    if (url.includes("/shorts/")) {

        const id = url.split("/shorts/")[1].split("?")[0];

        return `https://www.youtube.com/embed/${id}`;

    }

    return url;

}

    if (loading) {

        return (

            <Layout>

                <h1 className="text-3xl">

                    Loading...

                </h1>

            </Layout>

        );

    }

    if (!run) {

        return (

            <Layout>

                <h1 className="text-3xl text-red-500">

                    Run Not Found

                </h1>

            </Layout>

        );

    }

        return (

        <Layout>

            <div className="max-w-6xl mx-auto">

                <button

                    onClick={() => navigate(-1)}

                    className="mb-8 bg-gray-700 hover:bg-gray-600 px-5 py-3 rounded-xl"

                >

                    ← Back

                </button>

                <div className="glass p-8 rounded-xl">

                    <div className="flex justify-between items-start">

                        <div>

                            <h1 className="text-5xl font-bold text-cyan-400">

                                {run.game.title}

                            </h1>

                            <h2 className="text-2xl mt-3 text-gray-300">

                                {run.category.name}

                            </h2>

                        </div>

                        <div>

                            <span

                                className={`px-5 py-2 rounded-xl font-bold

                                ${

                                    run.status === "APPROVED"

                                    ? "bg-green-600"

                                    : run.status === "PENDING"

                                    ? "bg-yellow-500 text-black"

                                    : "bg-red-600"

                                }

                                `}

                            >

                                {run.status}

                            </span>

                        </div>

                    </div>

                    <div className="grid grid-cols-2 gap-10 mt-10">

                        <div>

                            <h3 className="text-cyan-400 text-xl">

                                Player

                            </h3>

                            <p className="text-2xl mt-2">

                                {run.user.username}

                            </p>

                        </div>

                        <div>

                            <h3 className="text-cyan-400 text-xl">

                                Email

                            </h3>

                            <p className="text-2xl mt-2">

                                {run.user.email}

                            </p>

                        </div>

                        <div>

                            <h3 className="text-cyan-400 text-xl">

                                Time

                            </h3>

                            <p className="text-2xl mt-2">

                                {run.time_seconds} seconds

                            </p>

                        </div>

                        <div>

                            <h3 className="text-cyan-400 text-xl">

                                Submitted

                            </h3>

                            <p className="text-2xl mt-2">

                                {

                                    new Date(

                                        run.created_at

                                    ).toLocaleString()

                                }

                            </p>

                        </div>

                    </div>

                </div>

                <div className="glass p-8 rounded-xl mt-10">

                    <h2 className="text-3xl font-bold text-cyan-400 mb-6">

                        Video Proof

                    </h2>

                    <div className="aspect-video rounded-xl overflow-hidden">

                        <p>{convertYoutube(run.video_url)}</p>

                        <iframe

                            src={

                                convertYoutube(

                                    run.video_url

                                )

                            }

                            title="Run Video"

                            className="w-full h-full"

                            allowFullScreen

                        />

                    </div>

                    <a

                        href={run.video_url}

                        target="_blank"

                        rel="noreferrer"

                        className="inline-block mt-5 text-cyan-400 hover:underline"

                    >

                        Open Video in YouTube ↗

                    </a>

                </div>

                <CommentForm

                    runId={id}

                    onSubmit={submitComment}

                />

                <CommentList

                    comments={comments}

                    refresh={loadComments}

                />

            </div>

        </Layout>

    );
}
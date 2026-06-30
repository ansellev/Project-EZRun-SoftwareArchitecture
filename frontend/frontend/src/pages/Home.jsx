import { Link } from "react-router-dom";

import Layout from "../components/Layout";

export default function Home() {

    return (

        <Layout>

            <div className="max-w-7xl mx-auto">

                <section className="text-center py-24">

                    <h1 className="text-7xl font-extrabold text-cyan-400">

                        EZRUN

                    </h1>

                    <p className="text-2xl text-gray-300 mt-8">

                        The Ultimate Speedrunning Community

                    </p>

                    <p className="text-gray-400 mt-6 max-w-3xl mx-auto">

                        Submit your best speedruns, compete with players around

                        the world, climb the leaderboard, and become the fastest

                        runner.

                    </p>

                    <div className="flex justify-center gap-6 mt-12">

                        <Link

                            to="/games"

                            className="bg-cyan-500 hover:bg-cyan-400 px-8 py-4 rounded-xl text-black font-bold"

                        >

                            Browse Games

                        </Link>

                        <Link

                            to="/leaderboard"

                            className="border border-cyan-500 hover:bg-cyan-500 hover:text-black px-8 py-4 rounded-xl"

                        >

                            View Leaderboard

                        </Link>

                    </div>

                </section>

                <section className="grid lg:grid-cols-3 gap-8 mt-10">

                    <div className="glass p-10 rounded-xl text-center">

                        <h2 className="text-5xl font-bold text-cyan-400">

                            🎮

                        </h2>

                        <h3 className="text-2xl mt-5 font-bold">

                            Browse Games

                        </h3>

                        <p className="mt-4 text-gray-400">

                            Explore all supported games and available run

                            categories.

                        </p>

                    </div>

                    <div className="glass p-10 rounded-xl text-center">

                        <h2 className="text-5xl font-bold text-green-400">

                            🏆

                        </h2>

                        <h3 className="text-2xl mt-5 font-bold">

                            Compete

                        </h3>

                        <p className="mt-4 text-gray-400">

                            Submit your speedruns and compete against players

                            worldwide.

                        </p>

                    </div>

                    <div className="glass p-10 rounded-xl text-center">

                        <h2 className="text-5xl font-bold text-pink-400">

                            🎥

                        </h2>

                        <h3 className="text-2xl mt-5 font-bold">

                            Video Proof

                        </h3>

                        <p className="mt-4 text-gray-400">

                            Every run can include YouTube video verification

                            for fair competition.

                        </p>

                    </div>

                </section>

                <section className="mt-24">

                    <h2 className="text-5xl text-center text-cyan-400 font-bold">

                        Why EZRUN?

                    </h2>

                    <div className="grid lg:grid-cols-2 gap-8 mt-12">

                        <div className="glass p-8 rounded-xl">

                            ✅ Global Leaderboards

                        </div>

                        <div className="glass p-8 rounded-xl">

                            ✅ Multiple Game Categories

                        </div>

                        <div className="glass p-8 rounded-xl">

                            ✅ Secure Authentication

                        </div>

                        <div className="glass p-8 rounded-xl">

                            ✅ Community Comments

                        </div>

                        <div className="glass p-8 rounded-xl">

                            ✅ Run Verification

                        </div>

                        <div className="glass p-8 rounded-xl">

                            ✅ Admin Moderation

                        </div>

                    </div>

                </section>

                <section className="text-center py-24">

                    <h2 className="text-5xl font-bold text-cyan-400">

                        Ready to Become the Fastest?

                    </h2>

                    <p className="mt-6 text-gray-400">

                        Create an account and start submitting your runs today.

                    </p>

                    <div className="flex justify-center gap-6 mt-10">

                        <Link

                            to="/register"

                            className="bg-cyan-500 hover:bg-cyan-400 px-8 py-4 rounded-xl text-black font-bold"

                        >

                            Register

                        </Link>

                        <Link

                            to="/login"

                            className="border border-cyan-500 px-8 py-4 rounded-xl"

                        >

                            Login

                        </Link>

                    </div>

                </section>

            </div>

        </Layout>

    );

}
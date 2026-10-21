import {
    Link,
    Navigate,
} from "react-router-dom";

import Layout from "../components/Layout";

export default function Home() {

    const token = localStorage.getItem("token");

    if (token) {

        return <Navigate to="/dashboard" replace />;

    }

    return (

        <Layout>

            <div className="max-w-6xl mx-auto px-4 md:px-0">

                {/* HERO SECTION */}

                <section className="text-center py-20 md:py-32 relative overflow-hidden">

                    {/* Decorative glow element */}

                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#5865F2]/10 blur-[120px] rounded-full pointer-events-none -z-10" />

                    <h1 className="text-6xl md:text-8xl font-black tracking-tight text-white leading-none">

                        EZ

                        <span className="text-[#5865F2]">

                            RUN

                        </span>

                    </h1>

                    <p className="text-xl md:text-3xl text-slate-300 mt-6 font-semibold tracking-wide">

                        The Ultimate Speedrunning Community

                    </p>

                    <p className="text-slate-400 mt-6 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">

                        Submit your best speedruns, compete with players worldwide,

                        climb the live leaderboards, and prove you are the fastest.

                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-4 mt-12">

                        <Link

                            to="/games"

                            className="neon-btn px-8 py-4 text-base font-bold text-center"

                        >

                            Browse Games

                        </Link>

                        <Link

                            to="/leaderboard"

                            className="secondary-btn px-8 py-4 text-base font-bold text-center"

                        >

                            View Leaderboards

                        </Link>

                    </div>

                </section>

                {/* FEATURE CARDS */}

                <section className="grid md:grid-cols-3 gap-8 py-12">

                    <div className="glass p-10 rounded-2xl text-center relative overflow-hidden group">

                        <div className="absolute inset-0 bg-gradient-to-b from-[#5865F2]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                        <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-300">🎮</div>

                        <h3 className="text-2xl font-bold text-white">

                            Supported Games

                        </h3>

                        <p className="mt-4 text-slate-400 leading-relaxed text-sm md:text-base">

                            Explore supported titles, separate platforms, and specific run categories.

                        </p>

                    </div>

                    <div className="glass p-10 rounded-2xl text-center relative overflow-hidden group">

                        <div className="absolute inset-0 bg-gradient-to-b from-[#23A55A]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                        <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-300">🏆</div>

                        <h3 className="text-2xl font-bold text-white">

                            Compete & Conquer

                        </h3>

                        <p className="mt-4 text-slate-400 leading-relaxed text-sm md:text-base">

                            Submit your records and compete for top ranks on international leaderboards.

                        </p>

                    </div>

                    <div className="glass p-10 rounded-2xl text-center relative overflow-hidden group">

                        <div className="absolute inset-0 bg-gradient-to-b from-[#F23F42]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                        <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-300">🎥</div>

                        <h3 className="text-2xl font-bold text-white">

                            Video Verification

                        </h3>

                        <p className="mt-4 text-slate-400 leading-relaxed text-sm md:text-base">

                            Every submission is backed by video evidence to ensure maximum fairness.

                        </p>

                    </div>

                </section>

                {/* FEATURE HIGHLIGHTS */}

                <section className="py-20 border-t border-slate-800/80 mt-16">

                    <h2 className="text-4xl md:text-5xl text-center text-white font-extrabold tracking-tight">

                        Built for Speedrunners

                    </h2>

                    <p className="text-center text-slate-400 mt-4 max-w-xl mx-auto">

                        EZRUN is loaded with modern features designed to keep competition fierce and transparent.

                    </p>

                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mt-16">

                        {[

                            "Global Leaderboards",

                            "Multiple Game Categories",

                            "Secure Authentication",

                            "Community Comments",

                            "Video Proof Verification",

                            "Admin Moderation Panel"

                        ].map((feature, idx) => (

                            <div key={idx} className="glass p-6 rounded-xl flex items-center gap-4 hover:border-[#5865F2]/30 transition-all duration-300">

                                <span className="w-8 h-8 rounded-full bg-[#5865F2]/10 text-[#8EA1FF] flex items-center justify-center font-bold text-sm shrink-0">

                                    ✓

                                </span>

                                <span className="font-semibold text-slate-200">{feature}</span>

                            </div>

                        ))}

                    </div>

                </section>

                {/* CTA SECTION */}

                <section className="text-center py-20 md:py-28 glass rounded-3xl relative overflow-hidden my-16 border border-slate-800">

                    <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-[#161CBB]/20 blur-[100px] rounded-full pointer-events-none" />

                    <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#5865F2]/10 blur-[100px] rounded-full pointer-events-none" />

                    <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">

                        Ready to Claim Your Throne?

                    </h2>

                    <p className="mt-4 text-slate-400 max-w-md mx-auto text-sm md:text-base leading-relaxed">

                        Create your speedrun account today and start competing with the world's best.

                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">

                        <Link

                            to="/register"

                            className="neon-btn px-8 py-4 text-base font-bold text-center"

                        >

                            Register Now

                        </Link>

                        <Link

                            to="/login"

                            className="secondary-btn px-8 py-4 text-base font-bold text-center"

                        >

                            Sign In

                        </Link>

                    </div>

                </section>

            </div>

        </Layout>

    );

}
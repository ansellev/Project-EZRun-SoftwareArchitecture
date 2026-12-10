import { Link } from "react-router-dom";
import Navbar from "./Navbar";

export default function Layout({ children, fullBleed = false }) {
    return (
        <div className="min-h-screen flex flex-col bg-[#101014] text-[#FFFFFF]">
            <Navbar />

            <main className={fullBleed ? "flex-1" : "section flex-1 py-8 sm:py-10"}>
                {children}
            </main>

            <footer className="border-t border-[#374151] bg-[#101014] mt-16">
                <div className="section py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[14px] text-[#A1A1AA]">
                    <div className="flex items-center gap-2.5">
                        <span className="font-bold text-[#FFFFFF] tracking-tight">EZRUN</span>
                        <span>•</span>
                        <span>Competitive Speedrunning Archive</span>
                    </div>

                    <div className="flex items-center gap-6">
                        <Link to="/games" className="hover:text-[#FFFFFF] transition-colors">
                            Games
                        </Link>
                        <Link to="/categories" className="hover:text-[#FFFFFF] transition-colors">
                            Categories
                        </Link>
                        <Link to="/leaderboard" className="hover:text-[#FFFFFF] transition-colors">
                            Leaderboard
                        </Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}

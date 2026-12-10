import { NavLink } from "react-router-dom";
import {
    FaChartLine,
    FaChevronRight,
    FaGamepad,
    FaHome,
    FaLayerGroup,
    FaTools,
    FaUpload,
    FaUser,
} from "react-icons/fa";
import { isAdmin, isGuest } from "../utils/auth";

export default function Sidebar() {
    const menus = [
        { title: "Dashboard", path: "/dashboard", icon: <FaHome />, guest: false },
        { title: "Games", path: "/games", icon: <FaGamepad />, guest: true },
        { title: "Categories", path: "/categories", icon: <FaLayerGroup />, guest: true },
        { title: "Leaderboard", path: "/leaderboard", icon: <FaChartLine />, guest: true },
        { title: "Submit Run", path: "/submit-run", icon: <FaUpload />, guest: false },
        { title: "Profile", path: "/profile", icon: <FaUser />, guest: false },
    ];

    return (
        <aside className="w-68 bg-[#101014] border-r border-[#374151] flex flex-col justify-between">
            <div>
                <div className="px-5 py-5 border-b border-[#374151]">
                    <p className="text-[12px] text-[#A1A1AA]">Navigation</p>
                    <h2 className="text-[18px] font-semibold text-[#FFFFFF] mt-0.5">
                        Main Menu
                    </h2>
                </div>

                <div className="p-3 space-y-1">
                    {menus.map((menu) => {
                        if (isGuest() && !menu.guest) return null;

                        return (
                            <NavLink
                                key={menu.path}
                                to={menu.path}
                                className={({ isActive }) =>
                                    `flex items-center justify-between rounded-[8px] px-3.5 py-2.5 text-[14px] transition-colors ${
                                        isActive
                                            ? "bg-[#1A1A20] text-[#33BFFF] font-medium border border-[#374151]"
                                            : "text-[#A1A1AA] hover:bg-[#1A1A20] hover:text-[#FFFFFF]"
                                    }`
                                }
                            >
                                <div className="flex items-center gap-3">
                                    <span>{menu.icon}</span>
                                    <span>{menu.title}</span>
                                </div>
                                <FaChevronRight className="text-[10px] opacity-60" />
                            </NavLink>
                        );
                    })}
                </div>

                {isAdmin() && (
                    <div className="mt-4 pt-4 border-t border-[#374151] px-3">
                        <p className="px-2 text-[12px] text-[#A1A1AA] mb-2">
                            Administration
                        </p>
                        <NavLink
                            to="/admin"
                            className={({ isActive }) =>
                                `flex justify-between items-center rounded-[8px] px-3.5 py-2.5 text-[14px] transition-colors ${
                                    isActive
                                        ? "bg-[#FF5A5F] text-[#FFFFFF] font-medium"
                                        : "text-[#A1A1AA] hover:bg-[#1A1A20] hover:text-[#FFFFFF]"
                                }`
                            }
                        >
                            <div className="flex items-center gap-3">
                                <FaTools />
                                <span>Admin Panel</span>
                            </div>
                            <FaChevronRight className="text-[10px] opacity-60" />
                        </NavLink>
                    </div>
                )}
            </div>

            <div className="border-t border-[#374151] p-4">
                <div className="surface-panel p-3.5 text-center">
                    <h3 className="text-[14px] font-semibold text-[#FFFFFF]">EZRUN</h3>
                    <p className="text-[12px] text-[#A1A1AA] mt-0.5">
                        Speedrun Management Platform
                    </p>
                </div>
            </div>
        </aside>
    );
}

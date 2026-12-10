import { Link, NavLink, useNavigate } from "react-router-dom";
import {
    FaBars,
    FaChevronDown,
    FaGamepad,
    FaShieldAlt,
    FaSignOutAlt,
    FaTachometerAlt,
    FaTimes,
    FaUser,
} from "react-icons/fa";
import { useEffect, useRef, useState } from "react";
import { isGuest } from "../utils/auth";

export default function Navbar() {
    const navigate = useNavigate();
    const [openMenu, setOpenMenu] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const menuRef = useRef(null);

    const guest = isGuest();
    const username = localStorage.getItem("username") || "Runner";
    const role = localStorage.getItem("role") || "USER";
    const avatarLetter = username.charAt(0).toUpperCase();

    const menus = [
        { title: "Games", path: "/games" },
        { title: "Categories", path: "/categories" },
        { title: "Leaderboard", path: "/leaderboard" },
        ...(!guest ? [{ title: "Submit Run", path: "/submit-run" }] : []),
    ];

    useEffect(() => {
        function close(e) {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setOpenMenu(false);
            }
        }

        document.addEventListener("mousedown", close);
        return () => document.removeEventListener("mousedown", close);
    }, []);

    function handleLogout() {
        localStorage.clear();
        setOpenMenu(false);
        setMobileOpen(false);
        navigate("/");
    }

    return (
        <header className="sticky top-0 z-50 bg-[#101014]/95 backdrop-blur-md border-b border-[#374151]">
            <div className="section h-16 flex items-center justify-between gap-4">
                {/* BRAND */}
                <Link
                    to={guest ? "/" : "/dashboard"}
                    className="flex items-center gap-2.5 shrink-0"
                >
                    <div className="w-9 h-9 rounded-[8px] bg-[#1A1A20] border border-[#374151] flex items-center justify-center text-[#33BFFF] text-base">
                        <FaGamepad />
                    </div>
                    <span className="text-[18px] font-bold tracking-tight text-[#FFFFFF]">
                        EZ<span className="text-[#33BFFF]">RUN</span>
                    </span>
                </Link>

                {/* DESKTOP NAV */}
                <nav className="hidden lg:flex items-center gap-7">
                    {menus.map((menu) => (
                        <NavLink
                            key={menu.path}
                            to={menu.path}
                            className={({ isActive }) =>
                                `text-[14px] leading-[20px] transition-colors py-1 border-b-2 ${
                                    isActive
                                        ? "text-[#FFFFFF] font-medium border-[#33BFFF]"
                                        : "text-[#A1A1AA] font-normal border-transparent hover:text-[#FFFFFF]"
                                }`
                            }
                        >
                            {menu.title}
                        </NavLink>
                    ))}
                </nav>

                {/* DESKTOP RIGHT */}
                <div className="hidden lg:flex items-center gap-3">
                    {guest ? (
                        <>
                            <Link
                                to="/login"
                                className="inline-flex items-center justify-center h-[40px] px-4 rounded-[4px] border border-[#374151] hover:border-[#FFFFFF] text-[14px] font-medium text-[#FFFFFF] transition-colors"
                            >
                                Sign In
                            </Link>
                            <Link
                                to="/register"
                                className="inline-flex items-center justify-center h-[40px] px-4 rounded-[8px] bg-[#FFFFFF] hover:bg-[#E4E4E7] text-[#000000] text-[14px] font-medium transition-colors"
                            >
                                Register
                            </Link>
                        </>
                    ) : (
                        <div className="relative" ref={menuRef}>
                            <button
                                type="button"
                                onClick={() => setOpenMenu(!openMenu)}
                                className="flex items-center gap-2.5 bg-[#1A1A20] hover:border-[#33BFFF] border border-[#374151] rounded-full pl-1.5 pr-3.5 h-[40px] transition-colors cursor-pointer"
                            >
                                <div className="w-7 h-7 rounded-full bg-[#33BFFF] flex items-center justify-center font-semibold text-[#000000] text-xs">
                                    {avatarLetter}
                                </div>
                                <span className="text-[14px] font-medium text-[#FFFFFF]">
                                    {username}
                                </span>
                                <FaChevronDown
                                    className={`text-[10px] text-[#A1A1AA] transition-transform duration-150 ${
                                        openMenu ? "rotate-180" : ""
                                    }`}
                                />
                            </button>

                            {openMenu && (
                                <div className="absolute right-0 top-[calc(100%+8px)] w-60 rounded-[8px] border border-[#374151] bg-[#1A1A20] overflow-hidden z-50 animate-scaleIn">
                                    <div className="px-4 py-3 bg-[#101014] border-b border-[#374151] flex items-center gap-3">
                                        <div className="w-9 h-9 rounded-full bg-[#33BFFF] flex items-center justify-center text-sm font-semibold text-[#000000] shrink-0">
                                            {avatarLetter}
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-[14px] font-medium text-[#FFFFFF] truncate">
                                                {username}
                                            </p>
                                            <p className="text-[12px] text-[#A1A1AA]">
                                                {role}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="py-1">
                                        <Link
                                            to="/dashboard"
                                            onClick={() => setOpenMenu(false)}
                                            className="flex items-center gap-3 px-4 py-2.5 text-[14px] text-[#FFFFFF] hover:bg-[#101014] transition-colors"
                                        >
                                            <FaTachometerAlt className="text-[#A1A1AA] text-xs" />
                                            <span>Dashboard</span>
                                        </Link>

                                        <Link
                                            to="/profile"
                                            onClick={() => setOpenMenu(false)}
                                            className="flex items-center gap-3 px-4 py-2.5 text-[14px] text-[#FFFFFF] hover:bg-[#101014] transition-colors"
                                        >
                                            <FaUser className="text-[#A1A1AA] text-xs" />
                                            <span>Profile</span>
                                        </Link>

                                        {role === "ADMIN" && (
                                            <Link
                                                to="/admin"
                                                onClick={() => setOpenMenu(false)}
                                                className="flex items-center gap-3 px-4 py-2.5 text-[14px] text-[#33BFFF] hover:bg-[#101014] transition-colors"
                                            >
                                                <FaShieldAlt className="text-xs" />
                                                <span>Admin Panel</span>
                                            </Link>
                                        )}
                                    </div>

                                    <div className="border-t border-[#374151]">
                                        <button
                                            type="button"
                                            onClick={handleLogout}
                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-[14px] font-medium text-[#FF5A5F] hover:bg-[#FF5A5F] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                                        >
                                            <FaSignOutAlt className="text-xs" />
                                            <span>Logout</span>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* MOBILE MENU TOGGLE */}
                <button
                    type="button"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle navigation menu"
                    className="lg:hidden w-10 h-10 rounded-[8px] border border-[#374151] bg-[#1A1A20] text-[#FFFFFF] flex items-center justify-center cursor-pointer"
                >
                    {mobileOpen ? <FaTimes /> : <FaBars />}
                </button>
            </div>

            {/* MOBILE DRAWER */}
            {mobileOpen && (
                <div className="lg:hidden border-t border-[#374151] bg-[#101014] px-4 py-4 space-y-1.5 animate-fadeIn">
                    {menus.map((menu) => (
                        <NavLink
                            key={menu.path}
                            to={menu.path}
                            onClick={() => setMobileOpen(false)}
                            className={({ isActive }) =>
                                `block px-3.5 py-2.5 rounded-[8px] text-[14px] font-medium transition-colors ${
                                    isActive
                                        ? "bg-[#1A1A20] text-[#33BFFF] border border-[#374151]"
                                        : "text-[#A1A1AA] hover:bg-[#1A1A20] hover:text-[#FFFFFF]"
                                }`
                            }
                        >
                            {menu.title}
                        </NavLink>
                    ))}

                    <div className="pt-3 mt-2 border-t border-[#374151] space-y-2">
                        {guest ? (
                            <div className="grid grid-cols-2 gap-3">
                                <Link
                                    to="/login"
                                    onClick={() => setMobileOpen(false)}
                                    className="h-[40px] rounded-[4px] border border-[#374151] text-[#FFFFFF] text-[14px] font-medium flex items-center justify-center"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    to="/register"
                                    onClick={() => setMobileOpen(false)}
                                    className="h-[40px] rounded-[8px] bg-[#FFFFFF] text-[#000000] text-[14px] font-medium flex items-center justify-center"
                                >
                                    Register
                                </Link>
                            </div>
                        ) : (
                            <>
                                <Link
                                    to="/dashboard"
                                    onClick={() => setMobileOpen(false)}
                                    className="flex items-center gap-3 px-3.5 py-2.5 rounded-[8px] text-[14px] text-[#FFFFFF] hover:bg-[#1A1A20]"
                                >
                                    <FaTachometerAlt className="text-[#A1A1AA]" />
                                    Dashboard
                                </Link>
                                <Link
                                    to="/profile"
                                    onClick={() => setMobileOpen(false)}
                                    className="flex items-center gap-3 px-3.5 py-2.5 rounded-[8px] text-[14px] text-[#FFFFFF] hover:bg-[#1A1A20]"
                                >
                                    <FaUser className="text-[#A1A1AA]" />
                                    Profile ({username})
                                </Link>
                                {role === "ADMIN" && (
                                    <Link
                                        to="/admin"
                                        onClick={() => setMobileOpen(false)}
                                        className="flex items-center gap-3 px-3.5 py-2.5 rounded-[8px] text-[14px] text-[#33BFFF] hover:bg-[#1A1A20]"
                                    >
                                        <FaShieldAlt />
                                        Admin Panel
                                    </Link>
                                )}
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-[8px] text-[14px] font-medium text-[#FF5A5F] hover:bg-[#FF5A5F]/15 cursor-pointer"
                                >
                                    <FaSignOutAlt />
                                    Logout
                                </button>
                            </>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
}

import { NavLink } from "react-router-dom";

import {
    FaHome,
    FaGamepad,
    FaLayerGroup,
    FaTrophy,
    FaUser,
    FaUpload,
    FaTools,
    FaChevronRight,
    FaChartLine,
} from "react-icons/fa";

import {
    isAdmin,
    isGuest,
} from "../utils/auth";

function Sidebar() {

    const menus = [];

    // ==========================
    // MAIN MENU
    // ==========================

    menus.push({
        title: "Dashboard",
        path: "/dashboard",
        icon: <FaHome />,
        guest: false,
    });

    menus.push({
        title: "Games",
        path: "/games",
        icon: <FaGamepad />,
        guest: true,
    });

    menus.push({
        title: "Categories",
        path: "/categories",
        icon: <FaLayerGroup />,
        guest: true,
    });

    menus.push({
        title: "Leaderboard",
        path: "/leaderboard",
        icon: <FaChartLine />,
        guest: true,
    });

    menus.push({
        title: "Submit Run",
        path: "/submit-run",
        icon: <FaUpload />,
        guest: false,
    });

    menus.push({
        title: "Profile",
        path: "/profile",
        icon: <FaUser />,
        guest: false,
    });

    return (

        <aside
            className="
            w-72
            bg-[#1E1F22]
            border-r
            border-slate-800
            flex
            flex-col
            justify-between">

            {/* ========================== */}
            {/* TOP */}
            {/* ========================== */}

            <div>

                <div
                    className="px-8 py-8">

                    <p
                        className="
                        text-xs
                        uppercase
                        tracking-[4px]
                        text-slate-500
                        mb-2">

                        Navigation

                    </p>

                    <h2
                        className="
                        text-2xl
                        font-bold
                        text-[#5865F2]">

                        Main Menu

                    </h2>

                </div>

                {/* MENU */}

                <div
                    className="px-4 space-y-2">

                    {

                        menus.map(menu => {

                            if (
                                isGuest() &&
                                !menu.guest
                            ) return null;

                            return (

                                <NavLink

                                    key={menu.path}

                                    to={menu.path}

                                    className={

                                        ({ isActive }) =>

                                            `

                                            flex

                                            items-center

                                            justify-between

                                            rounded-2xl

                                            px-5

                                            py-4

                                            transition-all

                                            duration-300

                                            ${

                                                isActive

                                                ?

                                                "bg-[#5865F2] text-white shadow-lg shadow-[#5865F2]/20"

                                                :

                                                "hover:bg-[#2B2D31] text-slate-300"

                                            }

                                            `

                                    }

                                >

                                    <div
                                        className="flex items-center gap-4">

                                        <span
                                            className="text-xl">

                                            {menu.icon}

                                        </span>

                                        <span
                                            className="font-medium">

                                            {menu.title}

                                        </span>

                                    </div>

                                    <FaChevronRight />

                                </NavLink>

                            );

                        })

                    }

                </div>

                {/* ========================== */}
                {/* ADMIN */}
                {/* ========================== */}

                {

                    isAdmin()

                    &&

                    <>

                        <div
                            className="
                            border-t
                            border-slate-800
                            my-8">

                        </div>

                        <div
                            className="px-8">

                            <p
                                className="
                                text-xs
                                uppercase
                                tracking-[4px]
                                text-slate-500
                                mb-4">

                                Administration

                            </p>

                        </div>

                        <div
                            className="px-4">

                            <NavLink

                                to="/admin"

                                className={

                                    ({ isActive }) =>

                                        `

                                        flex

                                        justify-between

                                        items-center

                                        rounded-2xl

                                        px-5

                                        py-4

                                        transition-all

                                        duration-300

                                        ${

                                            isActive

                                            ?

                                            "bg-red-500 text-white shadow-lg"

                                            :

                                            "hover:bg-slate-800"

                                        }

                                        `

                                }

                            >

                                <div
                                    className="flex items-center gap-4">

                                    <FaTools />

                                    Admin Panel

                                </div>

                                <FaChevronRight />

                            </NavLink>

                        </div>

                    </>

                }

            </div>

            {/* ========================== */}
            {/* FOOTER */}
            {/* ========================== */}

            <div
                className="
                border-t
                border-slate-800
                p-6">

                <div
                    className="
                    glass
                    p-5
                    text-center">

                    <h3
                        className="
                        text-[#5865F2]
                        font-bold">

                        EZRUN

                    </h3>

                    <p
                        className="
                        text-sm
                        text-slate-400
                        mt-2">

                        Speedrun Management Platform

                    </p>

                    <div
                        className="
                        mt-4
                        text-xs
                        text-slate-500">

                        Version 1.0.0

                    </div>

                </div>

            </div>

        </aside>

    );

}

export default Sidebar;
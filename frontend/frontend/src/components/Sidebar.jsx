import { NavLink } from "react-router-dom";

import {

    FaHome,

    FaGamepad,

    FaLayerGroup,

    FaTrophy,

    FaUser,

    FaUpload,

    FaTools,

} from "react-icons/fa";

import {

    isGuest,

    isAdmin,

} from "../utils/auth";

export default function Sidebar() {

    const menus = [];

    if (!isGuest()) {

        menus.push({

            title: "Dashboard",

            path: "/dashboard",

            icon: <FaHome />,

        });

    }

    menus.push({

        title: "Games",

        path: "/games",

        icon: <FaGamepad />,

    });

    menus.push({

        title: "Categories",

        path: "/categories",

        icon: <FaLayerGroup />,

    });

    if (!isGuest()) {

        menus.push({

            title: "Submit Run",

            path: "/submit-run",

            icon: <FaUpload />,

        });

    }

    menus.push({

        title: "Leaderboard",

        path: "/leaderboard",

        icon: <FaTrophy />,

    });

    if (!isGuest()) {

        menus.push({

            title: "Profile",

            path: "/profile",

            icon: <FaUser />,

        });

    }

    if (isAdmin()) {

        menus.push({

            title: "Admin",

            path: "/admin",

            icon: <FaTools />,

        });

    }

    return (

        <div className="w-64 bg-[#111827] border-r border-cyan-500 min-h-screen">

            <div className="p-8">

                <h2 className="text-cyan-400 text-2xl font-bold">

                    Navigation

                </h2>

            </div>

            {menus.map((menu) => (

                <NavLink

                    key={menu.path}

                    to={menu.path}

                    className={({ isActive }) =>

                        `flex items-center gap-4 px-8 py-4 transition

                        ${

                            isActive

                                ? "bg-cyan-600"

                                : "hover:bg-[#1f2937]"

                        }`

                    }

                >

                    {menu.icon}

                    <span>{menu.title}</span>

                </NavLink>

            ))}

        </div>

    );

}
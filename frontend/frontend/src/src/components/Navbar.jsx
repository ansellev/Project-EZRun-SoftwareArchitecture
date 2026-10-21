import { FaBell, FaGamepad, FaUserCircle } from "react-icons/fa";
import { Link } from "react-router-dom";

import {
    isGuest,
    logout,
} from "../utils/auth";

function Navbar() {

    const email = localStorage.getItem("email");
    const role = localStorage.getItem("role");

    function roleColor() {

        if (role === "ADMIN")
            return "bg-red-500";

        if (role === "USER")
            return "bg-[#5865F2]";

        return "bg-gray-500";

    }

    return (

        <header
            className="sticky top-0 z-50
            backdrop-blur-xl
            bg-[#0b1120]/80
            border-b border-slate-700">

            <div
                className="h-20
                max-w-[1800px]
                mx-auto
                px-8
                flex
                justify-between
                items-center">

                {/* LOGO */}

                <Link
                    to="/dashboard"
                    className="flex items-center gap-4">

                    <div
                        className="
                        w-14
                        h-14
                        rounded-2xl
                        bg-[#5865F2]
                        flex
                        items-center
                        justify-center
                        shadow-lg
                        shadow-[#5865F2]/30">

                        <FaGamepad
                            className="text-2xl text-white"
                        />

                    </div>

                    <div>

                        <h1
                            className="text-3xl font-bold tracking-wide">

                            EZ

                            <span className="text-[#5865F2]">

                                RUN

                            </span>

                        </h1>

                        <p
                            className="text-slate-400 text-sm">

                            Speedrun Platform

                        </p>

                    </div>

                </Link>

                {/* RIGHT */}

                {

                    isGuest()

                    ?

                    (

                        <div className="flex gap-4">

                            <Link

                                to="/login"

                                className="secondary-btn px-6 py-3"

                            >

                                Login

                            </Link>

                            <Link

                                to="/register"

                                className="neon-btn px-6 py-3"

                            >

                                Register

                            </Link>

                        </div>

                    )

                    :

                    (

                        <div
                            className="flex items-center gap-6">

                            {/* Notification */}

                            <button
                                className="relative
                                w-12
                                h-12
                                rounded-xl
                                bg-slate-800
                                hover:bg-slate-700
                                transition">

                                <FaBell
                                    className="mx-auto text-[#5865F2]"
                                />

                                <span
                                    className="
                                    absolute
                                    top-2
                                    right-2
                                    w-2
                                    h-2
                                    rounded-full
                                    bg-red-500">

                                </span>

                            </button>

                            {/* USER */}

                            <div
                                className="flex items-center gap-4">

                                <FaUserCircle
                                    className="
                                    text-5xl
                                    text-[#5865F2]"
                                />

                                <div>

                                    <p
                                        className="font-semibold">

                                        {

                                            email

                                        }

                                    </p>

                                    <span
                                        className={`
                                        inline-block
                                        mt-1
                                        px-3
                                        py-1
                                        rounded-full
                                        text-xs
                                        font-bold
                                        text-white

                                        ${roleColor()}
                                        `}>

                                        {

                                            role

                                        }

                                    </span>

                                </div>

                            </div>

                            {/* LOGOUT */}

                            <button

                                onClick={logout}

                                className="
                                neon-btn
                                px-6
                                py-3">

                                Logout

                            </button>

                        </div>

                    )

                }

            </div>

        </header>

    );

}

export default Navbar;
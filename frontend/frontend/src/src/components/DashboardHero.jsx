import { Link } from "react-router-dom";

import {

    FaGamepad,

    FaUpload,

    FaTrophy,

} from "react-icons/fa";

import { isGuest } from "../utils/auth";

export default function DashboardHero() {

    return (

        <section

            className="

            relative

            overflow-hidden

            rounded-3xl

            border

            border-slate-800

            bg-gradient-to-br

            from-[#2B2D31]

            to-[#1E1F22]

            p-10

            shadow-2xl">

            {/* Glow */}

            <div

                className="

                absolute

                -top-24

                -right-24

                h-72

                w-72

                rounded-full

                bg-[#5865F2]/10

                blur-3xl">

            </div>

            <div

                className="

                relative

                grid

                lg:grid-cols-2

                gap-10

                items-center">

                {/* LEFT */}

                <div>

                    <span

                        className="

                        inline-flex

                        rounded-full

                        bg-[#5865F2]/10

                        text-[#8EA1FF]

                        px-4

                        py-2

                        text-sm

                        font-semibold">

                        🚀 Welcome Back

                    </span>

                    <h1

                        className="

                        mt-6

                        text-6xl

                        font-black

                        leading-tight

                        text-white">

                        Welcome to

                        <span

                            className="text-[#5865F2]">

                            {" "}EZRUN

                        </span>

                    </h1>

                    <p

                        className="

                        mt-6

                        text-lg

                        leading-8

                        text-slate-400

                        max-w-xl">

                        EZRUN merupakan platform speedrun modern untuk

                        mengelola leaderboard, submit run,

                        approval run, serta komunitas speedrunner

                        dalam satu aplikasi.

                    </p>

                    <div

                        className="

                        mt-10

                        flex

                        flex-wrap

                        gap-4">

                        <Link

                            to="/leaderboard"

                            className="

                            flex

                            items-center

                            gap-3

                            rounded-xl

                            bg-[#5865F2]

                            px-7

                            py-4

                            font-semibold

                            text-white

                            transition

                            hover:bg-[#4752c4]

                            hover:scale-105">

                            <FaTrophy />

                            Leaderboard

                        </Link>

                        {

                            !isGuest()

                            &&

                            <Link

                                to="/submit-run"

                                className="

                                flex

                                items-center

                                gap-3

                                rounded-xl

                                border

                                border-slate-700

                                bg-[#23272A]

                                px-7

                                py-4

                                font-semibold

                                text-slate-200

                                transition

                                hover:border-[#5865F2]

                                hover:bg-[#2b2d31]">

                                <FaUpload />

                                Submit Run

                            </Link>

                        }

                    </div>

                </div>

                {/* RIGHT */}

                <div

                    className="

                    flex

                    justify-center">

                    <div

                        className="

                        relative

                        flex

                        h-80

                        w-80

                        items-center

                        justify-center

                        rounded-full

                        bg-[#5865F2]/10">

                        <div

                            className="

                            absolute

                            h-72

                            w-72

                            rounded-full

                            border

                            border-[#5865F2]/20">

                        </div>

                        <div

                            className="

                            absolute

                            h-56

                            w-56

                            rounded-full

                            border

                            border-[#5865F2]/20">

                        </div>

                        <FaGamepad

                            className="

                            text-[120px]

                            text-[#5865F2]"/>

                    </div>

                </div>

            </div>

        </section>

    );

}
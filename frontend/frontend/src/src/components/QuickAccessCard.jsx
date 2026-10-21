import { Link } from "react-router-dom";

import { FaArrowRight } from "react-icons/fa";

export default function QuickAccessCard({

    icon,

    title,

    description,

    to,

    color,

}) {

    return (

        <Link

            to={to}

            className="

            group

            flex

            items-center

            justify-between

            rounded-2xl

            border

            border-slate-800

            bg-[#2B2D31]

            p-6

            transition-all

            duration-300

            hover:border-[#5865F2]

            hover:-translate-y-1

            hover:shadow-[0_0_25px_rgba(88,101,242,0.12)]

        "

        >

            <div className="flex items-center gap-5">

                <div

                    className={`

                    h-16

                    w-16

                    rounded-2xl

                    flex

                    items-center

                    justify-center

                    text-3xl

                    ${color}

                    `}

                >

                    {icon}

                </div>

                <div>

                    <h3

                        className="

                        text-xl

                        font-bold">

                        {title}

                    </h3>

                    <p

                        className="

                        mt-1

                        text-slate-400">

                        {description}

                    </p>

                </div>

            </div>

            <FaArrowRight

                className="

                text-slate-500

                group-hover:text-[#5865F2]

                group-hover:translate-x-2

                transition"

            />

        </Link>

    );

}
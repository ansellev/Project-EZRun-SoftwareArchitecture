import {
    FaCrown,
    FaDesktop,
    FaGlobeAsia,
    FaPlayCircle,
} from "react-icons/fa";

function PodiumCard({

    run,

    medal,

    color,

    height,

    position,

}) {

    if (!run) return null;

    return (

        <div
            className={`
            flex
            flex-col
            justify-end
            ${position}
        `}
        >

            <div

                className="
                rounded-3xl
                border
                border-slate-700
                bg-[#2B2D31]
                overflow-hidden
                shadow-xl"

            >

                <div
                    className={`
                    ${color}
                    h-2
                `}
                />

                <div className="p-6">

                    <div className="text-5xl mb-3">

                        {medal}

                    </div>

                    {

                        medal==="🥇" &&

                        <FaCrown

                            className="text-yellow-400 text-3xl mb-4"

                        />

                    }

                    <h2

                        className="text-2xl font-bold"

                    >

                        {run.user?.username}

                    </h2>

                    <div

                        className="
                        mt-4
                        text-4xl
                        font-mono
                        font-bold
                        text-[#5865F2]"

                    >

                        {run.formattedTime}

                    </div>

                    <div

                        className="
                        mt-6
                        space-y-3
                        text-slate-400"

                    >

                        <div className="flex gap-3">

                            <FaDesktop/>

                            {run.platform}

                        </div>

                        <div className="flex gap-3">

                            <FaGlobeAsia/>

                            {

                                run.user?.country ||

                                "Global"

                            }

                        </div>

                    </div>

                    {

                        run.video_url &&

                        <a

                            href={run.video_url}

                            target="_blank"

                            rel="noreferrer"

                            className="
                            mt-6
                            inline-flex
                            items-center
                            gap-2
                            bg-[#5865F2]
                            hover:bg-[#4752C4]
                            px-5
                            py-3
                            rounded-xl
                            font-semibold"

                        >

                            <FaPlayCircle/>

                            Watch Run

                        </a>

                    }

                </div>

            </div>

            <div

                className={`
                ${height}
                ${color}
                rounded-b-3xl
            `}
            />

        </div>

    );

}

export default function LeaderboardPodium({

    leaderboard,

}) {

    return (

        <div

            className="
            grid
            md:grid-cols-3
            gap-6
            items-end
            mb-12"

        >

            <PodiumCard

                run={leaderboard[1]}

                medal="🥈"

                color="bg-slate-400"

                height="h-40"

            />

            <PodiumCard

                run={leaderboard[0]}

                medal="🥇"

                color="bg-yellow-400"

                height="h-56"

            />

            <PodiumCard

                run={leaderboard[2]}

                medal="🥉"

                color="bg-orange-500"

                height="h-32"

            />

        </div>

    );

}
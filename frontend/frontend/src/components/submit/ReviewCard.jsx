import {
    FaGamepad,
    FaLayerGroup,
    FaDesktop,
    FaClock,
    FaVideo,
} from "react-icons/fa";

function Row({ icon, title, value }) {

    return (

        <div className="flex justify-between items-center py-4 border-b border-slate-700">

            <div className="flex items-center gap-3 text-slate-400">

                {icon}

                <span>{title}</span>

            </div>

            <div className="font-bold text-white">

                {value || "-"}

            </div>

        </div>

    );

}

export default function ReviewCard({

    game,

    category,

    platform,

    time,

    video,

}) {

    const formattedTime =

        `${time.hours || "00"}:${time.minutes || "00"}:${time.seconds || "00"}.${time.milliseconds || "000"}`;

    return (

        <div className="glass rounded-3xl p-8">

            <h2 className="text-3xl font-bold mb-8">

                Review Submission

            </h2>

            <Row

                icon={<FaGamepad />}

                title="Game"

                value={game?.title}

            />

            <Row

                icon={<FaLayerGroup />}

                title="Category"

                value={category?.name}

            />

            <Row

                icon={<FaDesktop />}

                title="Platform"

                value={platform}

            />

            <Row

                icon={<FaClock />}

                title="Time"

                value={formattedTime}

            />

            <Row

                icon={<FaVideo />}

                title="Video"

                value={video || "-"}

            />

        </div>

    );

}
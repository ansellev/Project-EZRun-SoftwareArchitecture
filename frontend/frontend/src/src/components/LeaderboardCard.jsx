import {

    FaPlayCircle,

    FaDesktop,

    FaGlobeAsia,

    FaArrowRight,

} from "react-icons/fa";

import { Link } from "react-router-dom";

import Card from "./ui/Card";
import Button from "./ui/Button";

export default function LeaderboardCard({

    run,

    rank,

}) {

    const medal =

        rank === 1

        ? "🥇"

        : rank === 2

        ? "🥈"

        : rank === 3

        ? "🥉"

        : `#${rank}`;

    return (

        <Card

            className="
            hover:border-[#5865F2]
            transition-all
            duration-300"

        >

            <div className="flex justify-between">

                <div>

                    <div className="text-3xl font-bold">

                        {medal}

                    </div>

                    <h2

                        className="mt-4 text-2xl font-bold"

                    >

                        {

                            run.user?.username ||

                            "Anonymous"

                        }

                    </h2>

                </div>

                <div

                    className="
                    text-3xl
                    font-mono
                    text-[#5865F2]
                    font-bold"

                >

                    {run.formattedTime}

                </div>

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

            <div

                className="
                mt-8
                flex
                gap-3"

            >

                {

                    run.video_url &&

                    <Button

                        as="a"

                        href={run.video_url}

                        target="_blank"

                    >

                        <FaPlayCircle/>

                        Watch

                    </Button>

                }

                <Button

                    variant="secondary"

                    as={Link}

                    to={`/runs/${run.run_id}`}

                >

                    <FaArrowRight/>

                    Details

                </Button>

            </div>

        </Card>

    );

}
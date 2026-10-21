import Card from "../ui/Card";
import { FaGamepad } from "react-icons/fa";

export default function GameSelector({

    games,

    selected,

    onSelect,

}) {

    return (

        <div
            className="
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-3
            gap-6"
        >

            {

                games.map(game => (

                    <Card

                        key={game.game_id}

                        onClick={() => onSelect(game)}

                        className={`
                        cursor-pointer
                        transition-all
                        duration-300
                        hover:scale-[1.02]
                        ${
                            selected?.game_id === game.game_id
                                ? "border-[#5865F2] ring-2 ring-[#5865F2]"
                                : ""
                        }
                    `}

                    >

                        <div className="flex items-center gap-4">

                            <div
                                className="
                                w-14
                                h-14
                                rounded-xl
                                bg-[#5865F2]/10
                                flex
                                items-center
                                justify-center"
                            >

                                <FaGamepad
                                    className="text-2xl text-[#5865F2]"
                                />

                            </div>

                            <div>

                                <h2 className="text-lg font-bold">

                                    {game.title}

                                </h2>

                                <p className="text-slate-400 mt-1">

                                    {game.description}

                                </p>

                            </div>

                        </div>

                    </Card>

                ))

            }

        </div>

    );

}
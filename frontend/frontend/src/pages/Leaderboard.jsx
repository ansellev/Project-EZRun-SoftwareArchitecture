import { useEffect, useState } from "react";

import Layout from "../components/Layout";

import { getGames } from "../services/games";
import { getCategoriesByGame } from "../services/categories";
import { getLeaderboard } from "../services/runs";
import { Link } from "react-router-dom";

export default function Leaderboard() {

    const [games, setGames] = useState([]);
    const [categories, setCategories] = useState([]);
    const [leaderboard, setLeaderboard] = useState([]);

    const [gameId, setGameId] = useState("");
    const [categoryId, setCategoryId] = useState("");

    useEffect(() => {

        loadGames();

    }, []);

    async function loadGames() {

        try {

            const response = await getGames();

            setGames(response.data);

        }

        catch(err){

            console.log(err);

        }

    }

    async function selectGame(id){

        setGameId(id);

        setCategoryId("");

        setLeaderboard([]);

        const response =

        await getCategoriesByGame(id);

        setCategories(response.data);

    }

    async function selectCategory(id){

        setCategoryId(id);

        const response =

        await getLeaderboard(

            gameId,

            id,

        );

        setLeaderboard(response.data);

    }

    return(

        <Layout>

            <h1

                className="text-5xl font-bold text-cyan-400"

            >

                Leaderboard

            </h1>

            <div

                className="grid grid-cols-2 gap-6 mt-10"

            >

                <select

                    className="input"

                    value={gameId}

                    onChange={(e)=>

                        selectGame(

                            e.target.value

                        )

                    }

                >

                    <option value="">

                        Select Game

                    </option>

                    {

                        games.map(game=>(

                            <option

                                key={game.game_id}

                                value={game.game_id}

                            >

                                {game.title}

                            </option>

                        ))

                    }

                </select>

                <select

                    className="input"

                    value={categoryId}

                    onChange={(e)=>

                        selectCategory(

                            e.target.value

                        )

                    }

                >

                    <option value="">

                        Select Category

                    </option>

                    {

                        categories.map(category=>(

                            <option

                                key={category.category_id}

                                value={category.category_id}

                            >

                                {category.name}

                            </option>

                        ))

                    }

                </select>

            </div>

            <table

                className="w-full mt-10"

            >

                <thead>

                    <tr

                        className="border-b border-cyan-500"

                    >

                        <th className="py-3">

                            Rank

                        </th>

                        <th>

                            Player

                        </th>

                        <th>

                            Time

                        </th>

                        <th>

                            Video

                        </th>

                    </tr>

                </thead>

                <tbody>

                    {

                        leaderboard.map(

                            (run,index)=>(

                                <tr

                                    key={run.run_id}

                                    className="border-b border-gray-700"

                                >

                                    <td>

                                        #{index+1}

                                    </td>

                                    <td>

                                        {

                                            run.user?.username ||

                                            run.user?.email ||

                                            "Unknown"

                                        }

                                    </td>

                                    <td>

                                        {

                                            run.formattedTime

                                        }

                                    </td>

                                    <td>

<div className="flex gap-4">

<a

href={run.video_url}

target="_blank"

rel="noreferrer"

className="text-cyan-400"

>

Watch

</a>

<Link

to={`/runs/${run.run_id}`}

className="text-pink-400"

>

Details

</Link>

</div>

</td>

                                </tr>

                            )

                        )

                    }

                </tbody>

            </table>

        </Layout>

    );

}
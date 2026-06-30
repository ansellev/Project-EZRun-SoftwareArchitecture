import { useEffect, useState } from "react";

import Layout from "../components/Layout";
import GameForm from "../components/GameForm";

import {
    getGames,
    createGame,
    updateGame,
    deleteGame,
} from "../services/games";

import { isAdmin } from "../utils/auth";

export default function Games() {

    const [games, setGames] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingGame, setEditingGame] = useState(null);

    useEffect(() => {
        loadGames();
    }, []);

    async function loadGames() {
        try {
            const response = await getGames();
            setGames(response.data);
        } catch (err) {
            console.log(err);
        }
    }

    async function saveGame(data) {
        try {

            if (editingGame) {

                await updateGame(
                    editingGame.game_id,
                    data
                );

            } else {

                await createGame(data);

            }

            setShowForm(false);
            setEditingGame(null);

            loadGames();

        } catch (err) {

            console.log(err);

        }
    }

    async function remove(id) {

        if (!window.confirm("Delete this game?"))
            return;

        await deleteGame(id);

        loadGames();

    }

    function edit(game) {

        setEditingGame(game);

        setShowForm(true);

    }

    return (

        <Layout>

            <div className="flex justify-between items-center mb-8">

                <h1 className="text-5xl font-bold text-cyan-400">

                    Games

                </h1>

                {

                    isAdmin() && (

                        <button

                            className="bg-cyan-500 hover:bg-cyan-400 px-5 py-3 rounded-xl font-bold text-black"

                            onClick={() => {

                                setEditingGame(null);

                                setShowForm(true);

                            }}

                        >

                            + Add Game

                        </button>

                    )

                }

            </div>

            {

                isAdmin() && showForm && (

                    <GameForm

                        onSubmit={saveGame}

                        initialData={

                            editingGame || {

                                title: "",

                                description: "",

                            }

                        }

                    />

                )

            }

            <table className="w-full mt-8">

                <thead>

                    <tr className="border-b border-cyan-500">

                        <th className="py-3 text-left">

                            Title

                        </th>

                        <th className="text-left">

                            Description

                        </th>

                        {

                            isAdmin() && (

                                <th className="text-center">

                                    Action

                                </th>

                            )

                        }

                    </tr>

                </thead>

                <tbody>

                    {

                        games.map((game) => (

                            <tr

                                key={game.game_id}

                                className="border-b border-gray-700"

                            >

                                <td className="py-4">

                                    {game.title}

                                </td>

                                <td>

                                    {game.description}

                                </td>

                                {

                                    isAdmin() && (

                                        <td className="text-center">

                                            <button

                                                className="bg-yellow-500 hover:bg-yellow-400 text-black px-4 py-2 rounded mr-3"

                                                onClick={() => edit(game)}

                                            >

                                                Edit

                                            </button>

                                            <button

                                                className="bg-red-500 hover:bg-red-400 px-4 py-2 rounded"

                                                onClick={() => remove(game.game_id)}

                                            >

                                                Delete

                                            </button>

                                        </td>

                                    )

                                }

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </Layout>

    );

}
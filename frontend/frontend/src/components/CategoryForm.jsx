import { useEffect, useState } from "react";

import { getGames } from "../services/games";

export default function CategoryForm({

    onSubmit,

    initialData,

}) {

    const [games, setGames] = useState([]);

    const [form, setForm] = useState({

        name: "",

        game_id: "",

    });

    useEffect(() => {

        loadGames();

    }, []);

    useEffect(() => {

        if (initialData) {

            setForm({

                name: initialData.name || "",

                game_id: initialData.game_id || "",

            });

        }

    }, [initialData]);

    async function loadGames() {

        try {

            const response = await getGames();

            setGames(response.data);

        }

        catch (err) {

            console.log(err);

        }

    }

    function handleChange(e) {

        setForm({

            ...form,

            [e.target.name]: e.target.value,

        });

    }

    function submit(e) {

        e.preventDefault();

        onSubmit(form);

    }

    return (

        <form

            onSubmit={submit}

            className="bg-[#111827] p-8 rounded-xl mt-8 border border-cyan-500"

        >

            <h2 className="text-3xl font-bold text-cyan-400 mb-6">

                {

                    initialData

                        ?

                        "Edit Category"

                        :

                        "Add Category"

                }

            </h2>

            <label className="block mb-2">

                Category Name

            </label>

            <input

                className="w-full bg-black border border-gray-700 rounded p-3 mb-6"

                name="name"

                value={form.name}

                onChange={handleChange}

                placeholder="Example : Any%"

            />

            <label className="block mb-2">

                Game

            </label>

            <select

                className="w-full bg-black border border-gray-700 rounded p-3 mb-6"

                name="game_id"

                value={form.game_id}

                onChange={handleChange}

            >

                <option value="">

                    Select Game

                </option>

                {

                    games.map((game) => (

                        <option

                            key={game.game_id}

                            value={game.game_id}

                        >

                            {game.title}

                        </option>

                    ))

                }

            </select>

            <button

                className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-6 py-3 rounded-lg"

            >

                {

                    initialData

                        ?

                        "Update Category"

                        :

                        "Save Category"

                }

            </button>

        </form>

    );

}
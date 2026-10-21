import { useEffect, useState } from "react";

import { getGames } from "../services/games";

import Button from "./ui/Button";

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

        } catch (err) {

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

        <form onSubmit={submit} className="space-y-6">

            <div>

                <label className="block mb-2 text-sm font-semibold text-slate-300">

                    Category Name

                </label>

                <input

                    className="input"

                    name="name"

                    value={form.name}

                    onChange={handleChange}

                    placeholder="Example: Any%, 100%, Glitchless"

                    required

                />

            </div>

            <div>

                <label className="block mb-2 text-sm font-semibold text-slate-300">

                    Game

                </label>

                <select

                    className="input"

                    name="game_id"

                    value={form.game_id}

                    onChange={handleChange}

                    required

                >

                    <option value="">Select Game</option>

                    {games.map((game) => (

                        <option key={game.game_id} value={game.game_id}>

                            {game.title}

                        </option>

                    ))}

                </select>

            </div>

            <div className="pt-2">

                <Button type="submit" className="w-full py-4 text-base">

                    {initialData ? "Update Category" : "Save Category"}

                </Button>

            </div>

        </form>

    );

}
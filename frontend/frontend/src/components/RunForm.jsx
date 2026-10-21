import { useState, useEffect } from "react";

import { getGames } from "../services/games";

import { getCategoriesByGame } from "../services/categories";

import Button from "./ui/Button";

export default function RunForm({

    onSubmit,

}) {

    const [games, setGames] = useState([]);

    const [categories, setCategories] = useState([]);

    const [form, setForm] = useState({

        game_id: "",

        category_id: "",

        video_url: "",

    });

    const [hours, setHours] = useState(0);

    const [minutes, setMinutes] = useState(0);

    const [seconds, setSeconds] = useState(0);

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

    async function loadCategories(gameId) {

        try {

            const response = await getCategoriesByGame(gameId);

            setCategories(response.data);

        } catch (err) {

            console.log(err);

        }

    }

    function handleChange(e) {

        const { name, value } = e.target;

        setForm({

            ...form,

            [name]: value,

        });

        if (name === "game_id") {

            setForm((prev) => ({

                ...prev,

                game_id: value,

                category_id: "",

            }));

            loadCategories(value);

        }

    }

    function submit(e) {

        e.preventDefault();

        if (minutes < 0 || minutes > 59) {

            alert("Minutes must be between 0 and 59.");

            return;

        }

        if (seconds < 0 || seconds > 59) {

            alert("Seconds must be between 0 and 59.");

            return;

        }

        const totalSeconds =

            Number(hours) * 3600 +

            Number(minutes) * 60 +

            Number(seconds);

        if (totalSeconds <= 0) {

            alert("Run time must be greater than 0.");

            return;

        }

        onSubmit({

            ...form,

            time_seconds: totalSeconds,

        });

    }

    return (

        <form onSubmit={submit} className="space-y-6">

            <div>

                <label className="block mb-2 text-sm font-semibold text-slate-300">

                    Game

                </label>

                <select

                    name="game_id"

                    value={form.game_id}

                    onChange={handleChange}

                    className="input"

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

            <div>

                <label className="block mb-2 text-sm font-semibold text-slate-300">

                    Category

                </label>

                <select

                    name="category_id"

                    value={form.category_id}

                    onChange={handleChange}

                    className="input"

                    required

                    disabled={!form.game_id}

                >

                    <option value="">Select Category</option>

                    {categories.map((category) => (

                        <option key={category.category_id} value={category.category_id}>

                            {category.name}

                        </option>

                    ))}

                </select>

            </div>

            <div>

                <label className="block mb-2 text-sm font-semibold text-slate-300">

                    Run Duration

                </label>

                <div className="grid grid-cols-3 gap-4">

                    <div>

                        <span className="text-xs text-slate-400 block mb-1">Hours</span>

                        <input

                            type="number"

                            min="0"

                            value={hours}

                            onChange={(e) => setHours(e.target.value)}

                            className="input"

                            required

                        />

                    </div>

                    <div>

                        <span className="text-xs text-slate-400 block mb-1">Minutes</span>

                        <input

                            type="number"

                            min="0"

                            max="59"

                            value={minutes}

                            onChange={(e) => setMinutes(e.target.value)}

                            className="input"

                            required

                        />

                    </div>

                    <div>

                        <span className="text-xs text-slate-400 block mb-1">Seconds</span>

                        <input

                            type="number"

                            min="0"

                            max="59"

                            value={seconds}

                            onChange={(e) => setSeconds(e.target.value)}

                            className="input"

                            required

                        />

                    </div>

                </div>

            </div>

            <div>

                <label className="block mb-2 text-sm font-semibold text-slate-300">

                    YouTube Video Proof URL

                </label>

                <input

                    type="text"

                    name="video_url"

                    placeholder="https://www.youtube.com/watch?v=..."

                    className="input"

                    value={form.video_url}

                    onChange={handleChange}

                    required

                />

            </div>

            <div className="pt-4">

                <Button type="submit" className="w-full py-4 text-base">

                    Submit Speedrun Record

                </Button>

            </div>

        </form>

    );

}
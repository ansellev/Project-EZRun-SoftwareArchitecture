import {
    useState,
    useEffect,
} from "react";

import {
    getGames,
} from "../services/games";

import {
    getCategoriesByGame,
} from "../services/categories";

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

        }

        catch (err) {

            console.log(err);

        }

    }

    async function loadCategories(gameId) {

        try {

            const response = await getCategoriesByGame(gameId);

            setCategories(response.data);

        }

        catch (err) {

            console.log(err);

        }

    }

    function handleChange(e) {

        const {

            name,

            value,

        } = e.target;

        setForm({

            ...form,

            [name]: value,

        });

        if (name === "game_id") {

            setForm(prev => ({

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

        <form

            onSubmit={submit}

            className="glass p-8 rounded-xl mt-8"

        >

            <h2

                className="text-4xl text-cyan-400 mb-8"

            >

                Submit Speedrun

            </h2>

            <select

                name="game_id"

                value={form.game_id}

                onChange={handleChange}

                className="input mb-5"

                required

            >

                <option value="">

                    Select Game

                </option>

                {

                    games.map(game => (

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

                name="category_id"

                value={form.category_id}

                onChange={handleChange}

                className="input mb-6"

                required

            >

                <option value="">

                    Select Category

                </option>

                {

                    categories.map(category => (

                        <option

                            key={category.category_id}

                            value={category.category_id}

                        >

                            {category.name}

                        </option>

                    ))

                }

            </select>

            <label className="block mb-3 text-cyan-400 font-semibold">

                Run Time

            </label>

            <div className="grid grid-cols-3 gap-5 mb-6">

                <div>

                    <label className="block mb-2">

                        Hours

                    </label>

                    <input

                        type="number"

                        min="0"

                        value={hours}

                        onChange={(e) =>

                            setHours(e.target.value)

                        }

                        className="input"

                        required

                    />

                </div>

                <div>

                    <label className="block mb-2">

                        Minutes

                    </label>

                    <input

                        type="number"

                        min="0"

                        max="59"

                        value={minutes}

                        onChange={(e) =>

                            setMinutes(e.target.value)

                        }

                        className="input"

                        required

                    />

                </div>

                <div>

                    <label className="block mb-2">

                        Seconds

                    </label>

                    <input

                        type="number"

                        min="0"

                        max="59"

                        value={seconds}

                        onChange={(e) =>

                            setSeconds(e.target.value)

                        }

                        className="input"

                        required

                    />

                </div>

            </div>

            <input

                type="text"

                name="video_url"

                placeholder="YouTube Video URL"

                className="input mb-6"

                value={form.video_url}

                onChange={handleChange}

                required

            />

            <button

                className="neon-btn w-full py-3 rounded-xl"

            >

                Submit Run

            </button>

        </form>

    );

}
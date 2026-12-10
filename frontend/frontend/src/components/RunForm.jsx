import { useEffect, useState } from "react";
import { getGames } from "../services/games";
import { getCategoriesByGame } from "../services/categories";
import Button from "./ui/Button";

export default function RunForm({ onSubmit }) {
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
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        async function fetchGames() {
            try {
                const response = await getGames();
                if (active) {
                    setGames(response.data);
                }
            } catch (err) {
                console.error(err);
            }
        }

        fetchGames();
        return () => {
            active = false;
        };
    }, []);

    async function loadCategories(gameId) {
        if (!gameId) {
            setCategories([]);
            return;
        }
        try {
            const response = await getCategoriesByGame(gameId);
            setCategories(response.data);
        } catch (err) {
            console.error(err);
        }
    }

    function handleChange(e) {
        const { name, value } = e.target;

        if (name === "game_id") {
            setForm((prev) => ({
                ...prev,
                game_id: value,
                category_id: "",
            }));
            loadCategories(value);
            return;
        }

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    function submit(e) {
        e.preventDefault();
        setError("");

        if (Number(minutes) < 0 || Number(minutes) > 59) {
            setError("Minutes must be between 0 and 59.");
            return;
        }

        if (Number(seconds) < 0 || Number(seconds) > 59) {
            setError("Seconds must be between 0 and 59.");
            return;
        }

        const totalSeconds =
            Number(hours) * 3600 + Number(minutes) * 60 + Number(seconds);

        if (totalSeconds <= 0) {
            setError("Run time must be greater than 0.");
            return;
        }

        onSubmit({
            ...form,
            time_seconds: totalSeconds,
        });
    }

    return (
        <form onSubmit={submit} className="space-y-4">
            {error && (
                <div className="rounded-[8px] border border-[#FF5A5F]/60 bg-[#FF5A5F]/15 px-4 py-3 text-[14px] text-[#FFFFFF]">
                    {error}
                </div>
            )}

            <div>
                <label className="block mb-1.5 text-[14px] font-medium text-[#FFFFFF]">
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
                <label className="block mb-1.5 text-[14px] font-medium text-[#FFFFFF]">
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
                <label className="block mb-1.5 text-[14px] font-medium text-[#FFFFFF]">
                    Run Duration
                </label>
                <div className="grid grid-cols-3 gap-3">
                    <div>
                        <span className="text-[12px] text-[#A1A1AA] block mb-1">Hours</span>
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
                        <span className="text-[12px] text-[#A1A1AA] block mb-1">Minutes</span>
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
                        <span className="text-[12px] text-[#A1A1AA] block mb-1">Seconds</span>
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
                <label className="block mb-1.5 text-[14px] font-medium text-[#FFFFFF]">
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

            <div className="pt-2">
                <Button type="submit" variant="primary" className="w-full">
                    Submit Speedrun Record
                </Button>
            </div>
        </form>
    );
}

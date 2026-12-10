import { useEffect, useState } from "react";
import { getGames } from "../services/games";
import Button from "./ui/Button";

export default function CategoryForm({
    onSubmit,
    initialData = null,
}) {
    const [games, setGames] = useState([]);
    const [form, setForm] = useState({
        name: initialData?.name || "",
        game_id: initialData?.game_id || "",
    });
    const [submitting, setSubmitting] = useState(false);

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

    function handleChange(e) {
        setForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    }

    async function submit(e) {
        e.preventDefault();
        try {
            setSubmitting(true);
            await onSubmit(form);
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <form onSubmit={submit} className="space-y-4">
            <div>
                <label className="block mb-1.5 text-[14px] font-medium text-[#FFFFFF]">
                    Category Name
                </label>
                <input
                    className="input"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Example: Any%, 100%, Glitchless"
                    disabled={submitting}
                    required
                />
            </div>

            <div>
                <label className="block mb-1.5 text-[14px] font-medium text-[#FFFFFF]">
                    Game
                </label>
                <select
                    className="input"
                    name="game_id"
                    value={form.game_id}
                    onChange={handleChange}
                    disabled={submitting}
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
                <Button
                    type="submit"
                    variant="primary"
                    disabled={submitting}
                    className="w-full"
                >
                    {submitting
                        ? "Saving..."
                        : initialData?.category_id
                            ? "Update Category"
                            : "Save Category"}
                </Button>
            </div>
        </form>
    );
}

import { useEffect, useMemo, useState } from "react";
import { FaPlus } from "react-icons/fa";

import Layout from "../components/Layout";
import GameForm from "../components/GameForm";
import GameCard from "../components/GameCard";
import PageHeader from "../components/ui/PageHeader";
import Button from "../components/ui/Button";
import SearchInput from "../components/ui/SearchInput";
import Loading from "../components/ui/Loading";
import EmptyState from "../components/ui/EmptyState";
import Modal from "../components/ui/Modal";

import {
    createGame,
    deleteGame,
    getGames,
    updateGame,
} from "../services/games";
import { isAdmin } from "../utils/auth";

export default function Games() {
    const [games, setGames] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editingGame, setEditingGame] = useState(null);
    const [feedback, setFeedback] = useState(null);

    async function loadGames() {
        try {
            setLoading(true);
            const response = await getGames();
            setGames(response.data);
        } catch (err) {
            console.error(err);
            setFeedback({ type: "error", text: "Failed to load games." });
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        let active = true;

        async function fetchInitial() {
            try {
                const response = await getGames();
                if (active) {
                    setGames(response.data);
                }
            } catch (err) {
                console.error(err);
                if (active) {
                    setFeedback({ type: "error", text: "Failed to load games." });
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        fetchInitial();
        return () => {
            active = false;
        };
    }, []);

    async function saveGame(data) {
        try {
            if (editingGame) {
                await updateGame(editingGame.game_id, data);
                setFeedback({ type: "success", text: "Game updated successfully." });
            } else {
                await createGame(data);
                setFeedback({ type: "success", text: "Game created successfully." });
            }
            setShowForm(false);
            setEditingGame(null);
            loadGames();
        } catch (err) {
            const msg = err.response?.data?.message || "Unable to save game.";
            setFeedback({
                type: "error",
                text: Array.isArray(msg) ? msg.join(", ") : msg,
            });
            throw err;
        }
    }

    async function remove(id) {
        if (!window.confirm("Delete this game?")) return;

        try {
            await deleteGame(id);
            setFeedback({ type: "success", text: "Game deleted successfully." });
            loadGames();
        } catch (err) {
            setFeedback({
                type: "error",
                text: err.response?.data?.message || "Unable to delete game.",
            });
        }
    }

    function edit(game) {
        setEditingGame(game);
        setShowForm(true);
    }

    const filteredGames = useMemo(() => {
        return games.filter((game) =>
            game.title.toLowerCase().includes(search.toLowerCase())
        );
    }, [games, search]);

    return (
        <Layout>
            <PageHeader
                title="Games"
                subtitle="Browse all available speedrun games and open their leaderboards."
                action={
                    isAdmin() && (
                        <Button
                            variant="primary"
                            onClick={() => {
                                setEditingGame(null);
                                setShowForm(true);
                            }}
                        >
                            <FaPlus className="text-xs" />
                            <span>Add Game</span>
                        </Button>
                    )
                }
            />

            {feedback && (
                <div
                    className={`mb-6 rounded-[8px] border px-4 py-3 text-[14px] flex items-center justify-between ${
                        feedback.type === "error"
                            ? "border-[#FF5A5F]/60 bg-[#FF5A5F]/15 text-[#FFFFFF]"
                            : "border-[#33BFFF]/60 bg-[#33BFFF]/15 text-[#FFFFFF]"
                    }`}
                >
                    <span>{feedback.text}</span>
                    <button
                        type="button"
                        onClick={() => setFeedback(null)}
                        className="text-xs font-medium text-[#A1A1AA] hover:text-[#FFFFFF] cursor-pointer"
                    >
                        Dismiss
                    </button>
                </div>
            )}

            <Modal
                open={showForm}
                onClose={() => {
                    setShowForm(false);
                    setEditingGame(null);
                }}
                title={editingGame ? "Edit Game" : "Add New Game"}
                subtitle="Manage game details and cover art."
                size="md"
            >
                <GameForm
                    key={editingGame?.game_id || "new"}
                    onSubmit={saveGame}
                    initialData={editingGame}
                />
            </Modal>

            <div className="mb-8 max-w-md">
                <SearchInput
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search games by title..."
                />
            </div>

            {loading ? (
                <Loading label="Loading games..." />
            ) : filteredGames.length === 0 ? (
                <EmptyState
                    title="No Games Found"
                    description="There are no games matching your search query."
                />
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
                    {filteredGames.map((game) => (
                        <GameCard
                            key={game.game_id}
                            game={game}
                            admin={isAdmin()}
                            onEdit={edit}
                            onDelete={remove}
                        />
                    ))}
                </div>
            )}
        </Layout>
    );
}

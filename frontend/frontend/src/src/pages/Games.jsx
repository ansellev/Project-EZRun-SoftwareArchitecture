import { useEffect, useMemo, useState } from "react";

import Layout from "../components/Layout";
import GameForm from "../components/GameForm";

import PageHeader from "../components/ui/PageHeader";
import Button from "../components/ui/Button";
import SearchInput from "../components/ui/SearchInput";
import Loading from "../components/ui/Loading";
import EmptyState from "../components/ui/EmptyState";
import Modal from "../components/ui/Modal";

import GameCard from "../components/GameCard";

import {
    getGames,
    createGame,
    updateGame,
    deleteGame,
} from "../services/games";

import { isAdmin } from "../utils/auth";

export default function Games() {

    const [games, setGames] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [showForm, setShowForm] = useState(false);

    const [editingGame, setEditingGame] = useState(null);

    useEffect(() => {

        loadGames();

    }, []);

    async function loadGames() {

        try {

            setLoading(true);

            const response = await getGames();

            setGames(response.data);

        }

        catch (err) {

            console.log(err);

        }

        finally {

            setLoading(false);

        }

    }

    async function saveGame(data) {

        try {

            if (editingGame) {

                await updateGame(
                    editingGame.game_id,
                    data
                );

            }

            else {

                await createGame(data);

            }

            setShowForm(false);

            setEditingGame(null);

            loadGames();

        }

        catch (err) {

            console.log(err);

            alert(

                err.response?.data?.message ||

                "Unable to save game."

            );

        }

    }

    async function remove(id) {

        const confirmDelete = window.confirm(

            "Delete this game?"

        );

        if (!confirmDelete) return;

        try {

            await deleteGame(id);

            loadGames();

        }

        catch (err) {

            console.log(err);

        }

    }

    function edit(game) {

        setEditingGame(game);

        setShowForm(true);

    }

    function view(game) {

        alert(

            `${game.title}\n\n${game.description}`

        );

    }

    const filteredGames = useMemo(() => {

        return games.filter((game) =>

            game.title

                .toLowerCase()

                .includes(search.toLowerCase())

        );

    }, [games, search]);
        return (

        <Layout>

            <PageHeader

                title="Games"

                subtitle="Browse and manage all available speedrun games."

                action={

                    isAdmin() && (

                        <Button

                            onClick={() => {

                                setEditingGame(null);

                                setShowForm(true);

                            }}

                        >

                            + Add Game

                        </Button>

                    )

                }

            />

            <Modal

    open={showForm}

    onClose={() => {

        setShowForm(false);

        setEditingGame(null);

    }}

    title={

        editingGame

            ? "Edit Game"

            : "Add New Game"

    }

    subtitle="Manage game information"

    size="md"

>

    <GameForm

        onSubmit={saveGame}

        initialData={

            editingGame || {

                title: "",

                description: "",

            }

        }

    />

</Modal>

            <div className="mb-8">

                <SearchInput

                    value={search}

                    onChange={(e) =>

                        setSearch(e.target.value)

                    }

                    placeholder="Search games..."

                />

            </div>

            {

                loading ? (

                    <Loading />

                ) : filteredGames.length === 0 ? (

                    <EmptyState

                        title="No Games Found"

                        description="There are no games matching your search."

                    />

                ) : (

                    <div

                        className="
                        grid
                        grid-cols-1
                        md:grid-cols-2
                        xl:grid-cols-3
                        2xl:grid-cols-4
                        gap-6">

                        {

                            filteredGames.map((game) => (

                                <GameCard

                                    key={game.game_id}

                                    game={game}

                                    onView={view}

                                    onEdit={edit}

                                    onDelete={() =>

                                        remove(game.game_id)

                                    }

                                />

                            ))

                        }

                    </div>

                )

            }

        </Layout>

    );

}
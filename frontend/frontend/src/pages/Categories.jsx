import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaPlus } from "react-icons/fa";

import Layout from "../components/Layout";
import CategoryForm from "../components/CategoryForm";
import CategoryCard from "../components/CategoryCard";
import PageHeader from "../components/ui/PageHeader";
import Button from "../components/ui/Button";
import Modal from "../components/ui/Modal";
import SearchInput from "../components/ui/SearchInput";
import Loading from "../components/ui/Loading";
import EmptyState from "../components/ui/EmptyState";

import {
    createCategory,
    deleteCategory,
    getCategories,
    updateCategory,
} from "../services/categories";
import { isAdmin } from "../utils/auth";

export default function Categories() {
    const navigate = useNavigate();

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);
    const [feedback, setFeedback] = useState(null);

    async function loadCategories() {
        try {
            setLoading(true);
            const response = await getCategories();
            setCategories(response.data);
        } catch (err) {
            console.error(err);
            setFeedback({ type: "error", text: "Failed to load categories." });
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        let active = true;

        async function fetchInitial() {
            try {
                const response = await getCategories();
                if (active) {
                    setCategories(response.data);
                }
            } catch (err) {
                console.error(err);
                if (active) {
                    setFeedback({ type: "error", text: "Failed to load categories." });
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

    const filteredCategories = useMemo(() => {
        const query = search.toLowerCase();
        return categories.filter(
            (category) =>
                category.name.toLowerCase().includes(query) ||
                category.game?.title?.toLowerCase().includes(query)
        );
    }, [categories, search]);

    async function saveCategory(data) {
        try {
            if (editingCategory) {
                await updateCategory(editingCategory.category_id, data);
                setFeedback({ type: "success", text: "Category updated successfully." });
            } else {
                await createCategory(data);
                setFeedback({ type: "success", text: "Category created successfully." });
            }
            setShowForm(false);
            setEditingCategory(null);
            loadCategories();
        } catch (error) {
            setFeedback({
                type: "error",
                text: error.response?.data?.message || "Failed to save category.",
            });
        }
    }

    async function remove(id) {
        if (!window.confirm("Are you sure you want to delete this category?")) return;

        try {
            await deleteCategory(id);
            setFeedback({ type: "success", text: "Category deleted successfully." });
            loadCategories();
        } catch (error) {
            setFeedback({
                type: "error",
                text: error.response?.data?.message || "Failed to delete category.",
            });
        }
    }

    function edit(category) {
        setEditingCategory(category);
        setShowForm(true);
    }

    function viewLeaderboard(category) {
        navigate(
            `/leaderboard?gameId=${category.game_id}&categoryId=${category.category_id}`
        );
    }

    return (
        <Layout>
            <PageHeader
                title="Categories"
                subtitle="Browse run categories across all games and open their official leaderboards."
                action={
                    isAdmin() && (
                        <Button
                            variant="primary"
                            onClick={() => {
                                setEditingCategory(null);
                                setShowForm(true);
                            }}
                        >
                            <FaPlus className="text-xs" />
                            <span>Add Category</span>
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
                    setEditingCategory(null);
                }}
                title={editingCategory ? "Edit Category" : "Add Category"}
                subtitle="Assign a speedrun category to a game."
            >
                <CategoryForm
                    key={editingCategory?.category_id || "new"}
                    onSubmit={saveCategory}
                    initialData={editingCategory}
                />
            </Modal>

            <div className="mb-8 max-w-md">
                <SearchInput
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search category or game..."
                />
            </div>

            {loading ? (
                <Loading label="Loading categories..." />
            ) : filteredCategories.length === 0 ? (
                <EmptyState
                    title="No Categories Found"
                    description="No category matched your search filter."
                />
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
                    {filteredCategories.map((category) => (
                        <CategoryCard
                            key={category.category_id}
                            category={category}
                            onView={viewLeaderboard}
                            onEdit={edit}
                            onDelete={remove}
                        />
                    ))}
                </div>
            )}
        </Layout>
    );
}

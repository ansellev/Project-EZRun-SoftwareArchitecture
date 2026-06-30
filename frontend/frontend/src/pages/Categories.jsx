import { useEffect, useState } from "react";

import Layout from "../components/Layout";
import CategoryForm from "../components/CategoryForm";

import {
    getCategories,
    createCategory,
    updateCategory,
    deleteCategory,
} from "../services/categories";

import { isAdmin } from "../utils/auth";

export default function Categories() {

    const [categories, setCategories] = useState([]);

    const [showForm, setShowForm] = useState(false);

    const [editingCategory, setEditingCategory] = useState(null);

    useEffect(() => {

        loadCategories();

    }, []);

    async function loadCategories() {

        try {

            const response =
                await getCategories();

            setCategories(response.data);

        }

        catch (err) {

            console.log(err);

        }

    }

    async function saveCategory(data) {

        try {

            if (editingCategory) {

                await updateCategory(

                    editingCategory.category_id,

                    data,

                );

            }

            else {

                await createCategory(data);

            }

            setEditingCategory(null);

            setShowForm(false);

            loadCategories();

        }

        catch (err) {

            console.log(err);

        }

    }

    async function remove(id) {

        const confirmDelete =

            window.confirm(

                "Delete this category?"

            );

        if (!confirmDelete)

            return;

        try {

            await deleteCategory(id);

            loadCategories();

        }

        catch (err) {

            console.log(err);

        }

    }

    function edit(category) {

        setEditingCategory(category);

        setShowForm(true);

    }

    return (

        <Layout>

            <div className="flex justify-between items-center mb-8">

                <h1 className="text-5xl font-bold text-cyan-400">

                    Categories

                </h1>

                {

                    isAdmin() && (

                        <button

                            className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-6 py-3 rounded-xl"

                            onClick={() => {

                                setEditingCategory(null);

                                setShowForm(true);

                            }}

                        >

                            + Add Category

                        </button>

                    )

                }

            </div>

            {

                isAdmin()

                &&

                showForm && (

                    <CategoryForm

                        onSubmit={saveCategory}

                        initialData={editingCategory}

                    />

                )

            }

            <table className="w-full mt-8">

                <thead>

                    <tr className="border-b border-cyan-500">

                        <th className="text-left py-4">

                            Category

                        </th>

                        <th className="text-left">

                            Game

                        </th>

                        {

                            isAdmin() && (

                                <th>

                                    Action

                                </th>

                            )

                        }

                    </tr>

                </thead>

                <tbody>

                    {

                        categories.map((category) => (

                            <tr

                                key={category.category_id}

                                className="border-b border-gray-700"

                            >

                                <td className="py-4">

                                    {category.name}

                                </td>

                                <td>

                                    {

                                        category.game?.title

                                    }

                                </td>

                                {

                                    isAdmin() && (

                                        <td>

                                            <button

                                                className="bg-yellow-500 hover:bg-yellow-400 text-black px-4 py-2 rounded mr-3"

                                                onClick={() =>

                                                    edit(category)

                                                }

                                            >

                                                Edit

                                            </button>

                                            <button

                                                className="bg-red-500 hover:bg-red-400 px-4 py-2 rounded"

                                                onClick={() =>

                                                    remove(

                                                        category.category_id

                                                    )

                                                }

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
import { useEffect, useState } from "react";

import Layout from "../components/Layout";

import CategoryForm from "../components/CategoryForm";

import PageHeader from "../components/ui/PageHeader";

import Button from "../components/ui/Button";

import Modal from "../components/ui/Modal";

import SearchInput from "../components/ui/SearchInput";

import Loading from "../components/ui/Loading";

import EmptyState from "../components/ui/EmptyState";

import CategoryCard from "../components/CategoryCard";

import { useMemo } from "react";

import {

    getCategories,

    createCategory,

    updateCategory,

    deleteCategory,

} from "../services/categories";

import { isAdmin } from "../utils/auth";

export default function Categories() {

    const [categories, setCategories] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [showForm, setShowForm] = useState(false);

    const [editingCategory, setEditingCategory] = useState(null);

    const filteredCategories = useMemo(() => {

    return categories.filter(category =>

        category.name

            .toLowerCase()

            .includes(search.toLowerCase())

    );

}, [categories, search]);

    useEffect(() => {

        loadCategories();

    }, []);

    async function loadCategories() {

    try {

        setLoading(true);

        const response = await getCategories();

        setCategories(response.data);

    }

    catch (err) {

        console.log(err);

    }

    finally {

        setLoading(false);

    }

}

    async function saveCategory(data) {

        try {

            if (editingCategory) {

                await updateCategory(editingCategory.category_id, data);

                alert("Category Updated successfully!");

            } else {

                await createCategory(data);

                alert("Category Created successfully!");

            }

            setShowForm(false);

            setEditingCategory(null);

            loadCategories();

        } catch (error) {

            alert(error.response?.data?.message || "Failed to save category");

        }

    }

    async function remove(id) {

        if (confirm("Are you sure you want to delete this category?")) {

            try {

                await deleteCategory(id);

                alert("Category deleted successfully!");

                loadCategories();

            } catch (error) {

                alert(error.response?.data?.message || "Failed to delete category");

            }

        }

    }

    function edit(category) {

        setEditingCategory(category);

        setShowForm(true);

    }

    return (

        <Layout>

            <PageHeader

                title="Categories"

                subtitle="Manage and browse all run categories across games."

                action={

                    isAdmin() && (

                        <Button

                            onClick={() => {

                                setEditingCategory(null);

                                setShowForm(true);

                            }}

                        >

                            + Add Category

                        </Button>

                    )

                }

            />

            <Modal

                open={showForm}

                onClose={() => {

                    setShowForm(false);

                    setEditingCategory(null);

                }}

                title={editingCategory ? "Edit Category" : "Add Category"}

            >

                <CategoryForm

                    onSubmit={saveCategory}

                    initialData={editingCategory}

                />

            </Modal>

            <div className="mb-8">

    <SearchInput

        value={search}

        onChange={(e) =>

            setSearch(e.target.value)

        }

        placeholder="Search category..."

    />

</div>

{

loading

?

<Loading/>

:

filteredCategories.length===0

?

<EmptyState

title="No Categories"

description="No category found."

/>

:

<div

className="
grid
grid-cols-1
md:grid-cols-2
xl:grid-cols-3
2xl:grid-cols-4
gap-6"

>

{

filteredCategories.map(category=>(

<CategoryCard

key={category.category_id}

category={category}

onView={()=>

alert(category.name)

}

onEdit={edit}

onDelete={remove}

/>

))

}

</div>

}

        </Layout>

    );

}
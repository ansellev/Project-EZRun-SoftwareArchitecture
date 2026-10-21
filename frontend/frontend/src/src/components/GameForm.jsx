import { useEffect, useState } from "react";

import Card from "./ui/Card";
import Button from "./ui/Button";
import Input from "./ui/Input";

export default function GameForm({

    onSubmit,

    initialData,

}) {

    const [form, setForm] = useState({

        title: "",

        description: "",

    });

    useEffect(() => {

        if (initialData) {

            setForm({

                title: initialData.title || "",

                description: initialData.description || "",

            });

        }

    }, [initialData]);

    function handleChange(e) {

        const {

            name,

            value,

        } = e.target;

        setForm({

            ...form,

            [name]: value,

        });

    }

    function submit(e) {

        e.preventDefault();

        onSubmit(form);

    }

    return (

        <Card className="mb-8">

            <div className="flex items-center justify-between mb-8">

                <div>

                    <h2 className="text-3xl font-bold">

                        {

                            initialData?.game_id

                                ? "Edit Game"

                                : "Add New Game"

                        }

                    </h2>

                    <p className="text-slate-400 mt-2">

                        Fill in the game information below.

                    </p>

                </div>

            </div>

            <form

                onSubmit={submit}

                className="space-y-6"

            >

                <Input

                    label="Game Title"

                    name="title"

                    value={form.title}

                    onChange={handleChange}

                    placeholder="Example: Elden Ring"

                    required

                />

                <div>

                    <label

                        className="block text-sm font-medium text-slate-300 mb-2"

                    >

                        Description

                    </label>

                    <textarea

                        name="description"

                        value={form.description}

                        onChange={handleChange}

                        rows={5}

                        placeholder="Write a short description..."

                        className="
                            w-full
                            rounded-xl
                            border
                            border-slate-700
                            bg-[#2B2D31]
                            px-4
                            py-3
                            text-white
                            placeholder:text-slate-500
                            focus:border-[#5865F2]
                            focus:outline-none
                            resize-none
                        "

                    />

                </div>

                <div

                    className="flex justify-end gap-4 pt-4"

                >

                    <Button

                        type="submit"

                    >

                        {

                            initialData?.game_id

                                ? "Update Game"

                                : "Create Game"

                        }

                    </Button>

                </div>

            </form>

        </Card>

    );

}
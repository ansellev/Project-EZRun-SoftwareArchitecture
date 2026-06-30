import {
    useState,
    useEffect,
} from "react";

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

            setForm(initialData);

        }

    }, [initialData]);

    function handleChange(e) {

        setForm({

            ...form,

            [e.target.name]: e.target.value,

        });

    }

    function submit(e) {

        e.preventDefault();

        onSubmit(form);

    }

    return (

        <form

            onSubmit={submit}

            className="bg-[#111827] p-8 rounded-xl mt-8"

        >

            <h2 className="text-3xl text-cyan-400 mb-6">

                {

                    form.game_id

                        ?

                        "Edit Game"

                        :

                        "Add Game"

                }

            </h2>

            <input

                className="w-full bg-black p-3 rounded mb-5"

                placeholder="Game Title"

                name="title"

                value={form.title}

                onChange={handleChange}

            />

            <textarea

                className="w-full bg-black p-3 rounded mb-5"

                rows="5"

                placeholder="Description"

                name="description"

                value={form.description}

                onChange={handleChange}

            />

            <button

                className="bg-cyan-500 px-6 py-3 rounded-lg"

            >

                {

                    form.game_id

                        ?

                        "Update Game"

                        :

                        "Save"

                }

            </button>

        </form>

    );

}
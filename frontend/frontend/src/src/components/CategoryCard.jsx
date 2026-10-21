import {

    FaLayerGroup,

    FaGamepad,

    FaEdit,

    FaTrash,

    FaArrowRight,

} from "react-icons/fa";

import Card from "./ui/Card";
import Button from "./ui/Button";

import { isAdmin } from "../utils/auth";

export default function CategoryCard({

    category,

    onEdit,

    onDelete,

    onView,

}) {

    return (

        <Card

            className="
            transition-all
            duration-300
            hover:-translate-y-1
            hover:border-[#5865F2]
            hover:shadow-xl"

        >

            <div className="flex justify-between">

                <div

                    className="
                    w-16
                    h-16
                    rounded-2xl
                    bg-[#5865F2]/10
                    flex
                    items-center
                    justify-center"

                >

                    <FaLayerGroup

                        className="text-3xl text-[#5865F2]"

                    />

                </div>

            </div>

            <h2

                className="mt-6 text-2xl font-bold"

            >

                {category.name}

            </h2>

            <div

                className="
                mt-5
                flex
                items-center
                gap-3
                text-slate-400"

            >

                <FaGamepad />

                <span>

                    {category.game?.title}

                </span>

            </div>

            <div

                className="
                mt-8
                flex
                gap-3"

            >

                <Button

                    className="flex-1"

                    onClick={() =>

                        onView(category)

                    }

                >

                    <FaArrowRight />

                    View

                </Button>

                {

                    isAdmin()

                    &&

                    <>

                        <Button

                            variant="secondary"

                            onClick={() =>

                                onEdit(category)

                            }

                        >

                            <FaEdit />

                        </Button>

                        <Button

                            variant="danger"

                            onClick={() =>

                                onDelete(category.category_id)

                            }

                        >

                            <FaTrash />

                        </Button>

                    </>

                }

            </div>

        </Card>

    );

}
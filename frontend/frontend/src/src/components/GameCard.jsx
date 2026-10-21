import {

    FaGamepad,

    FaEdit,

    FaTrash,

    FaArrowRight,

} from "react-icons/fa";

import Button from "./ui/Button";

import Card from "./ui/Card";

import { isAdmin } from "../utils/auth";

export default function GameCard({

    game,

    onEdit,

    onDelete,

    onView,

}) {

    return (

        <Card

            className="transition-all hover:-translate-y-1 hover:border-[#5865F2]">

            <div className="flex justify-between">

                <div

                    className="
                    w-16
                    h-16
                    rounded-2xl
                    bg-[#5865F2]/10
                    flex
                    items-center
                    justify-center">

                    <FaGamepad

                        className="text-3xl text-[#5865F2]"/>

                </div>

            </div>

            <h2

                className="mt-6 text-2xl font-bold">

                {game.title}

            </h2>

            <p

                className="
                mt-4
                text-slate-400
                line-clamp-3
                min-h-[72px]">

                {

                    game.description ||

                    "No description."

                }

            </p>

            <div

                className="
                mt-6
                text-sm
                text-slate-500">

                Created

                <br/>

                {

                    new Date(

                        game.created_at

                    ).toLocaleDateString()

                }

            </div>

            <div

                className="
                mt-8
                flex
                gap-3">

                <Button

                    className="flex-1"

                    onClick={()=>onView(game)}

                >

                    <FaArrowRight/>

                    View

                </Button>

                {

                    isAdmin()

                    &&

                    <>

                        <Button

                            variant="secondary"

                            onClick={()=>onEdit(game)}

                        >

                            <FaEdit/>

                        </Button>

                        <Button

                            variant="danger"

                            onClick={()=>onDelete(game)}

                        >

                            <FaTrash/>

                        </Button>

                    </>

                }

            </div>

        </Card>

    );

}
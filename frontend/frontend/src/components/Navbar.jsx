import { FaBell } from "react-icons/fa";
import { FaGamepad } from "react-icons/fa";
import { Link } from "react-router-dom";

import {

    isGuest,

    logout,

} from "../utils/auth";

function Navbar() {

    return (

        <header className="h-16 bg-[#0f172a] border-b border-cyan-500 flex items-center justify-between px-8">

            <div className="flex items-center gap-3">

                <FaGamepad

                    className="text-cyan-400 text-3xl"

                />

                <h1 className="text-3xl font-bold text-cyan-400">

                    EZRUN

                </h1>

            </div>

            {

                isGuest()

                ?

                (

                    <div className="flex gap-4">

                        <Link

                            to="/login"

                            className="bg-cyan-500 hover:bg-cyan-400 px-5 py-2 rounded-lg text-black font-bold"

                        >

                            Login

                        </Link>

                        <Link

                            to="/register"

                            className="border border-cyan-400 px-5 py-2 rounded-lg"

                        >

                            Register

                        </Link>

                    </div>

                )

                :

                (

                    <div className="flex items-center gap-6">

                        <FaBell

                            className="text-cyan-400 text-xl"

                        />

                        <div className="text-right">

                            <p className="font-bold">

                                {

                                    localStorage.getItem(

                                        "email"

                                    )

                                }

                            </p>

                            <small className="text-cyan-400">

                                {

                                    localStorage.getItem(

                                        "role"

                                    )

                                }

                            </small>

                        </div>

                        <button

                            onClick={logout}

                            className="bg-cyan-500 hover:bg-cyan-400 px-4 py-2 rounded-lg font-semibold text-black"

                        >

                            Logout

                        </button>

                    </div>

                )

            }

        </header>

    );

}

export default Navbar;
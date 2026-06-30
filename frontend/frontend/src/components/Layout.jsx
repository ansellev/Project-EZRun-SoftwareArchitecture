import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

import { isGuest } from "../utils/auth";

function Layout({ children }) {

    if (isGuest()) {

        return (

            <div className="bg-[#070B17] min-h-screen text-white">

                <Navbar />

                <main className="p-10">

                    {children}

                </main>

            </div>

        );

    }

    return (

        <div className="bg-[#070B17] min-h-screen text-white">

            <Navbar />

            <div className="flex">

                <Sidebar />

                <main className="flex-1 p-10">

                    {children}

                </main>

            </div>

        </div>

    );

}

export default Layout;
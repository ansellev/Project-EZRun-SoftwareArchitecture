import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

import { isGuest } from "../utils/auth";

function Layout({ children }) {

    if (isGuest()) {

        return (

            <div
                className="
                min-h-screen
                bg-[#0b1120]
                text-slate-100">

                <Navbar />

                <main
                    className="
                    max-w-7xl
                    mx-auto
                    px-6
                    lg:px-10
                    py-10
                    animate-[fade_0.35s_ease]">

                    {children}

                </main>

            </div>

        );

    }

    return (

        <div
            className="
            min-h-screen
            bg-[#0b1120]
            text-slate-100">

            <Navbar />

            <div
                className="flex">

                <Sidebar />

                <main
                    className="
                    flex-1
                    min-h-[calc(100vh-80px)]
                    overflow-y-auto">

                    <div
                        className="
                        max-w-7xl
                        mx-auto
                        px-6
                        lg:px-10
                        py-10
                        animate-[fade_0.35s_ease]">

                        {children}

                    </div>

                </main>

            </div>

        </div>

    );

}

export default Layout;
import {
    Link,
    NavLink,
    useNavigate,
} from "react-router-dom";

import {
    FaBell,
    FaChevronDown,
    FaCog,
    FaSignOutAlt,
    FaTachometerAlt,
    FaUser,
} from "react-icons/fa";

import {
    useState,
    useEffect,
    useRef,
} from "react";

import { isGuest } from "../utils/auth";

export default function Navbar() {

    const navigate = useNavigate();

    const [openMenu, setOpenMenu] = useState(false);

    const menuRef = useRef(null);

    const username =
        localStorage.getItem("username") || "Guest";

    const role =
        localStorage.getItem("role") || "USER";

    const avatarLetter =
        username.charAt(0).toUpperCase();

    const menus = [
        { title: "Games", path: "/games" },
        { title: "Categories", path: "/categories" },
        { title: "Leaderboard", path: "/leaderboard" },
        { title: "Submit Run", path: "/submit-run" },
    ];

    useEffect(() => {

        function close(e) {

            if (
                menuRef.current &&
                !menuRef.current.contains(e.target)
            ) {

                setOpenMenu(false);

            }

        }

        document.addEventListener("mousedown", close);

        return () =>
            document.removeEventListener(
                "mousedown",
                close
            );

    }, []);

    function logout() {

        localStorage.clear();

        navigate("/");

    }

    return (

<header className="sticky top-0 z-50 bg-[#0B0D13]/90 backdrop-blur-xl border-b border-white/5">

<div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">

{/* LOGO */}

<Link
to="/"
className="flex items-center gap-4"
>

<div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 via-indigo-500 to-violet-600 flex items-center justify-center text-3xl shadow-lg shadow-cyan-500/30">

🎮

</div>

<div>

<h1 className="text-3xl font-black">

EZ
<span className="text-cyan-400">

RUN

</span>

</h1>

<p className="text-xs text-slate-400">

Speedrunning Community

</p>

</div>

</Link>

{/* MENU */}

<nav className="hidden lg:flex gap-10">

{menus.map(menu=>(

<NavLink

key={menu.path}

to={menu.path}

className={({isActive})=>

`font-semibold transition

${

isActive

?

"text-white"

:

"text-slate-400 hover:text-white"

}

`

}

>

{menu.title}

</NavLink>

))}

</nav>

{/* RIGHT */}

{

isGuest()

?

(

<Link

to="/login"

className="bg-cyan-400 hover:bg-cyan-300 px-6 py-3 rounded-xl font-bold text-black"

>

Login

</Link>

)

:

(

<div className="flex items-center gap-5">

<button className="relative w-11 h-11 rounded-xl bg-[#1E1F22] hover:bg-[#313338] transition">

<FaBell className="mx-auto text-lg"/>

<span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"/>

</button>

<div

className="relative"

ref={menuRef}

>

<button

onClick={()=>setOpenMenu(!openMenu)}

className="flex items-center gap-4 bg-[#1E1F22] hover:bg-[#313338] rounded-2xl px-4 py-2 transition"

>

<div className="relative">

<div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-indigo-500 flex items-center justify-center font-black text-white text-lg">

{avatarLetter}

</div>

<span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-green-500 border-2 border-[#1E1F22]"/>

</div>

<div className="text-left">

<p className="font-bold">

{username}

</p>

<p className="text-xs text-slate-400">

{role}

</p>

</div>

<FaChevronDown
className={`transition ${openMenu?"rotate-180":""}`}
/>

</button>
{openMenu && (

    <div
        className="
        absolute
        right-0
        top-[calc(100%+12px)]
        w-72
        rounded-2xl
        border
        border-white/10
        bg-[#1E1F22]
        shadow-2xl
        shadow-black/50
        overflow-hidden
        animate-dropdown
        z-50
        "
    >

        {/* HEADER */}

        <div className="px-6 py-5 bg-gradient-to-r from-cyan-500/10 to-indigo-500/10">

            <div className="flex items-center gap-4">

                <div className="relative">

                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-400 to-indigo-500 flex items-center justify-center text-xl font-black">

                        {avatarLetter}

                    </div>

                    <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-green-500 border-2 border-[#1E1F22]" />

                </div>

                <div>

                    <h3 className="font-bold">

                        {username}

                    </h3>

                    <p className="text-sm text-slate-400">

                        {role}

                    </p>

                </div>

            </div>

        </div>

        {/* MENU */}

        <div className="py-2">

            <Link
                to="/profile"
                onClick={() => setOpenMenu(false)}
                className="flex items-center gap-4 px-6 py-4 hover:bg-[#313338] transition"
            >
                <FaUser />
                <span>Profile</span>
            </Link>

            <Link
                to="/dashboard"
                onClick={() => setOpenMenu(false)}
                className="flex items-center gap-4 px-6 py-4 hover:bg-[#313338] transition"
            >
                <FaTachometerAlt />
                <span>Dashboard</span>
            </Link>

            <button
                className="w-full text-left flex items-center gap-4 px-6 py-4 hover:bg-[#313338] transition"
            >
                <FaCog />
                <span>Settings</span>
            </button>

            {role === "ADMIN" && (

                <Link
                    to="/admin"
                    onClick={() => setOpenMenu(false)}
                    className="flex items-center gap-4 px-6 py-4 hover:bg-[#313338] transition"
                >
                    🛡
                    <span>Admin Panel</span>
                </Link>

            )}

        </div>

        <div className="border-t border-white/10" />

        <button
            onClick={logout}
            className="
            w-full
            flex
            items-center
            gap-4
            px-6
            py-4
            text-red-400
            hover:bg-red-500
            hover:text-white
            transition
            "
        >

            <FaSignOutAlt />

            Logout

        </button>

    </div>

)}

</div>

</div>

)

}

</div>

</header>

);

}
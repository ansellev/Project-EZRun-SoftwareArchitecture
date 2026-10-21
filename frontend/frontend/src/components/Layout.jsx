import Navbar from "./Navbar";

export default function Layout({ children }) {

    return (

        <div className="min-h-screen bg-[#0B1020] text-white">

            <Navbar />

            <main className="section py-10">

                {children}

            </main>

        </div>

    );

}
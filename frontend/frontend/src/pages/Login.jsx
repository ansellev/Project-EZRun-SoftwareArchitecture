import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../services/auth";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await login({
                email,
                password,
            });

            const token = response.data.access_token;

            localStorage.setItem("token", token);

            // Decode payload JWT
            const payload = JSON.parse(
                atob(token.split(".")[1])
            );

            localStorage.setItem(
    "token",
    token
);

localStorage.setItem(
    "userId",
    payload.userId
);

localStorage.setItem(
    "username",
    payload.username
);

localStorage.setItem(
    "email",
    payload.email
);

localStorage.setItem(
    "role",
    payload.role
);

            alert("Login Successful!");

            navigate("/dashboard");

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Login Failed"
            );

        }

    };

    return (

        <div className="min-h-screen flex justify-center items-center">

            <div className="glass w-[420px] p-10">

                <h1 className="text-4xl font-bold text-center text-[#5865F2]">

                    Welcome Back

                </h1>

                <p className="text-center text-gray-400 mt-2">

                    Ready to start speedrunning?

                </p>

                <form
                    className="mt-8"
                    onSubmit={handleSubmit}
                >

                    <input
                        className="input"
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e)=>setEmail(e.target.value)}
                    />

                    <input
                        className="input mt-5"
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e)=>setPassword(e.target.value)}
                    />

                    <button
                        className="neon-btn w-full mt-8 py-3 rounded-xl"
                    >
                        LOGIN
                    </button>

                </form>

                <p className="text-center mt-6">

                    Don't have an account?

                    <Link
                        className="text-[#5865F2] hover:underline ml-2"
                        to="/register"
                    >

                        Register

                    </Link>

                </p>

            </div>

        </div>

    );

}

export default Login;
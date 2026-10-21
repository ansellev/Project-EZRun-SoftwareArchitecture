import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../services/auth";

function Register() {

    const navigate = useNavigate();

    const [username,setUsername]=useState("");

    const [email,setEmail]=useState("");

    const [password,setPassword]=useState("");

    const [country, setCountry] = useState("");

    const handleSubmit=async(e)=>{

        e.preventDefault();

        try{

            await register({

                username,

                email,

                password,

                country,

            });

            alert("Registration Successful!");

            navigate("/");

        }

        catch(error){

            alert(

                error.response?.data?.message ||

                "Registration Failed"

            );

        }

    }

    return(

        <div className="min-h-screen flex justify-center items-center">

            <div className="glass w-[450px] p-10">

                <h1 className="text-4xl font-bold text-center text-[#5865F2]">

                    Create Account

                </h1>

                <form
                    className="mt-8"
                    onSubmit={handleSubmit}
                >

                    <input

                        className="input"

                        placeholder="Username"

                        value={username}

                        onChange={(e)=>setUsername(e.target.value)}

                    />

                    <input

                        className="input mt-5"

                        placeholder="Email"

                        value={email}

                        onChange={(e)=>setEmail(e.target.value)}

                    />

                    <input

                        type="password"

                        className="input mt-5"

                        placeholder="Password"

                        value={password}

                        onChange={(e)=>setPassword(e.target.value)}

                    />

                    <input
                        className="input mt-5"
                        placeholder="Country"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                    />

                    <button

                        className="neon-btn w-full mt-8 py-3 rounded-xl"

                    >

                        REGISTER

                    </button>

                </form>

                <p className="text-center mt-6">

                    Already have an account?

                    <Link

                        to="/login"

                        className="text-[#5865F2] hover:underline ml-2"

                    >

                        Login

                    </Link>

                </p>

            </div>

        </div>

    );

}

export default Register;
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { register } from "../services/auth";

export default function Register() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [country, setCountry] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            setLoading(true);
            await register({
                username: username.trim(),
                email: email.trim(),
                password,
                country: country.trim() || "Indonesia",
            });

            navigate("/login", {
                state: { registered: true },
            });
        } catch (err) {
            const msg = err.response?.data?.message;
            setError(
                Array.isArray(msg)
                    ? msg.join(", ")
                    : msg || "Registration failed. Please check your details."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout>
            <div className="min-h-[calc(100vh-220px)] flex items-center justify-center py-6">
                <div className="w-full max-w-md rounded-[8px] border border-[#374151] bg-[#1A1A20] p-6 sm:p-8">
                    <div>
                        <span className="inline-flex rounded-full bg-[#101014] border border-[#374151] px-3 py-1 text-[12px] font-medium text-[#33BFFF]">
                            Join EZRUN
                        </span>
                        <h1 className="mt-4 text-[24px] font-bold leading-[29px] text-[#FFFFFF]">
                            Create your account
                        </h1>
                        <p className="mt-1.5 text-[14px] leading-[22px] text-[#A1A1AA]">
                            Start submitting runs and competing on official boards.
                        </p>
                    </div>

                    {error && (
                        <div className="mt-5 rounded-[8px] border border-[#FF5A5F]/60 bg-[#FF5A5F]/15 px-4 py-3 text-[14px] text-[#FFFFFF]">
                            {error}
                        </div>
                    )}

                    <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                        <Input
                            label="Username"
                            placeholder="SpeedRunner99"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            disabled={loading}
                            required
                        />

                        <Input
                            label="Email"
                            type="email"
                            placeholder="runner@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={loading}
                            required
                        />

                        <Input
                            label="Password"
                            type="password"
                            placeholder="Minimum 6 characters"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            disabled={loading}
                            required
                        />

                        <Input
                            label="Country"
                            placeholder="Indonesia"
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                            disabled={loading}
                        />

                        <Button
                            type="submit"
                            variant="primary"
                            disabled={loading}
                            className="w-full mt-2"
                        >
                            {loading ? "Creating account..." : "Create Account"}
                        </Button>
                    </form>

                    <p className="text-center text-[14px] text-[#A1A1AA] mt-6 pt-5 border-t border-[#374151]">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="font-medium text-[#33BFFF] hover:underline"
                        >
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </Layout>
    );
}

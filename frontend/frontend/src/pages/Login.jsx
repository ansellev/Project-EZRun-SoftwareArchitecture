import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { login } from "../services/auth";

export default function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const registered = location.state?.registered;

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            setLoading(true);
            const response = await login({ email, password });
            const token = response.data.access_token;
            const payload = JSON.parse(atob(token.split(".")[1]));

            localStorage.setItem("token", token);
            localStorage.setItem("userId", payload.userId);
            localStorage.setItem("username", payload.username);
            localStorage.setItem("email", payload.email);
            localStorage.setItem("role", payload.role);

            navigate("/dashboard");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Invalid email or password. Please try again."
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
                            EZRUN Account
                        </span>
                        <h1 className="mt-4 text-[24px] font-bold leading-[29px] text-[#FFFFFF]">
                            Sign in to your account
                        </h1>
                        <p className="mt-1.5 text-[14px] leading-[22px] text-[#A1A1AA]">
                            Access your runner profile, submit runs, and manage records.
                        </p>
                    </div>

                    {registered && !error && (
                        <div className="mt-5 rounded-[8px] border border-[#22C55E]/50 bg-[#22C55E]/15 px-4 py-3 text-[14px] text-[#FFFFFF]">
                            Account created successfully. Please sign in to continue.
                        </div>
                    )}

                    {error && (
                        <div className="mt-5 rounded-[8px] border border-[#FF5A5F]/60 bg-[#FF5A5F]/15 px-4 py-3 text-[14px] text-[#FFFFFF]">
                            {error}
                        </div>
                    )}

                    <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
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
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            disabled={loading}
                            required
                        />

                        <Button
                            type="submit"
                            variant="primary"
                            disabled={loading}
                            className="w-full mt-2"
                        >
                            {loading ? "Signing in..." : "Sign In"}
                        </Button>
                    </form>

                    <p className="text-center text-[14px] text-[#A1A1AA] mt-6 pt-5 border-t border-[#374151]">
                        Don&apos;t have an account?{" "}
                        <Link
                            className="font-medium text-[#33BFFF] hover:underline"
                            to="/register"
                        >
                            Create one
                        </Link>
                    </p>
                </div>
            </div>
        </Layout>
    );
}

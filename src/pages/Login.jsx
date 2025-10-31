import React, { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

const Login = () => {
    const { login, loginWithGoogle, loginWithGithub } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        try {
            await login(email, password);
            navigate("/dashboard");
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen" style={{ backgroundColor: "#070a0a" }}>
            <form className="bg-[#435064] p-8 rounded-lg shadow-lg w-96 text-[#e1ebea]" onSubmit={handleLogin}>
                <h2 className="text-2xl font-bold text-[#a3c2c2] mb-4">Login</h2>
                {error && <p className="mb-2 text-red-400">{error}</p>}
                <input
                    type="email"
                    placeholder="Email"
                    className="w-full p-3 rounded-md mb-4 text-[#070a0a]"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    className="w-full p-3 rounded-md mb-4 text-[#070a0a]"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button className="w-full py-3 bg-[#727ba1] rounded-md hover:bg-[#a3c2c2] transition mb-4">Login</button>

                <div className="flex flex-col gap-2">
                    <button type="button" onClick={loginWithGoogle} className="w-full py-3 bg-[#db4437] rounded-md hover:bg-red-600 transition">Login with Google</button>
                    <button type="button" onClick={loginWithGithub} className="w-full py-3 bg-[#333] rounded-md hover:bg-gray-700 transition">Login with GitHub</button>
                </div>

                <button
                    type="button"
                    onClick={() => navigate("/forgot-password")}
                    className="mt-4 text-sm text-[#a3c2c2] hover:underline"
                >
                    Forgot Password?
                </button>
            </form>
        </div>
    );
};

export default Login;

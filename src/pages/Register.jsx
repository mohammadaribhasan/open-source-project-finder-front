// src/pages/Register.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

const Register = () => {
    const { user, register, loginWithGoogle, loginWithGithub } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");

    // Redirect to home if user is logged in
    useEffect(() => {
        if (user) navigate("/");
    }, [user, navigate]);

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        try {
            await register(email, password);
            // No need to navigate here; useEffect handles redirect
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div
            className="flex items-center justify-center min-h-screen"
            style={{ backgroundColor: "#070a0a" }}
        >
            <form
                className="bg-[#435064] p-8 rounded-lg shadow-lg w-96 text-[#e1ebea]"
                onSubmit={handleRegister}
            >
                <h2 className="text-2xl font-bold text-[#a3c2c2] mb-4">Register</h2>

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

                <input
                    type="password"
                    placeholder="Confirm Password"
                    className="w-full p-3 rounded-md mb-4 text-[#070a0a]"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                />

                <button className="w-full py-3 bg-[#727ba1] rounded-md hover:bg-[#a3c2c2] transition mb-4">
                    Register
                </button>

                <div className="flex flex-col gap-2">
                    <button
                        type="button"
                        onClick={loginWithGoogle}
                        className="w-full py-3 bg-[#db4437] rounded-md hover:bg-red-600 transition"
                    >
                        Register with Google
                    </button>
                    <button
                        type="button"
                        onClick={loginWithGithub}
                        className="w-full py-3 bg-[#333] rounded-md hover:bg-gray-700 transition"
                    >
                        Register with GitHub
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Register;

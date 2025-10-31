import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

const ForgotPassword = () => {
    const { resetPassword } = useAuth();
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleReset = async (e) => {
        e.preventDefault();
        setError(""); setMessage("");
        try {
            await resetPassword(email);
            setMessage("Password reset email sent! Check your inbox.");
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen" style={{ backgroundColor: "#070a0a" }}>
            <form className="bg-[#435064] p-8 rounded-lg shadow-lg w-96 text-[#e1ebea]" onSubmit={handleReset}>
                <h2 className="text-2xl font-bold text-[#a3c2c2] mb-4">Reset Password</h2>
                {error && <p className="mb-2 text-red-400">{error}</p>}
                {message && <p className="mb-2 text-green-400">{message}</p>}
                <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full p-3 rounded-md mb-4 text-[#070a0a]"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <button className="w-full py-3 bg-[#727ba1] rounded-md hover:bg-[#a3c2c2] transition">Send Reset Email</button>
            </form>
        </div>
    );
};

export default ForgotPassword;

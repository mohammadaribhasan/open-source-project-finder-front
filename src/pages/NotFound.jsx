// src/pages/NotFound.jsx
import React from "react";
import { Link } from "react-router";

const NotFound = () => {
    return (
        <div
            className="flex flex-col items-center justify-center min-h-screen text-center px-6"
            style={{ backgroundColor: "#070a0a", color: "#e1ebea" }}
        >
            <h1 className="text-9xl font-extrabold text-[#a3c2c2]">404</h1>
            <h2 className="mt-4 text-3xl font-bold text-[#727ba1]">Page Not Found</h2>
            <p className="mt-2 text-gray-400 max-w-md">
                Oops! The page you are looking for doesn’t exist or has been moved.
                Maybe you mistyped the URL, or the project got archived. 🛠️
            </p>

            <div className="mt-6 flex gap-4">
                <Link
                    to="/"
                    className="px-6 py-3 rounded-lg bg-[#727ba1] text-[#e1ebea] hover:bg-[#a3c2c2] transition font-medium"
                >
                    Back to Home
                </Link>
                <Link
                    to="/projects"
                    className="px-6 py-3 rounded-lg border border-[#a3c2c2] text-[#a3c2c2] hover:bg-[#a3c2c2] hover:text-[#070a0a] transition font-medium"
                >
                    Explore Projects
                </Link>
            </div>
        </div>
    );
};

export default NotFound;

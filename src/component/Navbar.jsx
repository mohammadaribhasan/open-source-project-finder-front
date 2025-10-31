import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext"; // your firebase auth context
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { user } = useAuth(); // get user info from context
    const navigate = useNavigate();

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects" },
        { name: "Inspiration", path: "/inspiration" },
        { name: "About", path: "/about" },
        { name: "Learn", path: "/learn" },
        { name: "Contact", path: "/contact" },
    ];

    const handleProfileClick = () => {
        navigate("/dashboard");
        setIsOpen(false);
    };

    return (
        <header className="fixed top-0 left-0 w-full z-50 shadow-md bg-[#070a0a] text-[#e1ebea]">
            <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
                {/* Logo */}
                <h1 className="text-2xl font-bold tracking-wide text-[#a3c2c2]">
                    OpenSource<span className="text-yellow-400">Finder</span>
                </h1>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-6">
                    <div className="flex gap-6">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                className={({ isActive }) =>
                                    `transition duration-300 ${isActive
                                        ? "text-[#a3c2c2] border-b-2 border-[#a3c2c2] pb-1"
                                        : "hover:text-[#727ba1]"
                                    }`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}
                    </div>

                    {/* Auth Section */}
                    <div className="flex items-center gap-4">
                        {!user ? (
                            <NavLink
                                to="/login"
                                className={({ isActive }) =>
                                    `px-4 py-2 rounded-lg font-medium border border-[#a3c2c2] text-[#a3c2c2] hover:bg-[#a3c2c2] hover:text-[#070a0a] transition ${isActive ? "bg-[#a3c2c2] text-[#070a0a]" : ""
                                    }`
                                }
                            >
                                Login
                            </NavLink>
                        ) : (
                            <img
                                src={user.photoURL || "https://i.ibb.co/0jqHpnp/default-avatar.png"}
                                alt={user.displayName || "User"}
                                className="h-10 w-10 rounded-full cursor-pointer border-2 border-[#a3c2c2]"
                                onClick={handleProfileClick}
                            />
                        )}
                    </div>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-2xl text-[#a3c2c2]"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <FaTimes /> : <FaBars />}
                </button>
            </div>

            {/* Mobile Nav */}
            {isOpen && (
                <div className="md:hidden flex flex-col items-center gap-4 py-6 text-lg shadow-lg bg-[#435064]">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            onClick={() => setIsOpen(false)}
                            className={({ isActive }) =>
                                `transition duration-300 ${isActive ? "text-[#a3c2c2]" : "hover:text-[#727ba1]"
                                }`
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}

                    {/* Auth Section */}
                    {!user ? (
                        <NavLink
                            to="/login"
                            onClick={() => setIsOpen(false)}
                            className={({ isActive }) =>
                                `px-4 py-2 rounded-lg font-medium border border-[#a3c2c2] text-[#a3c2c2] hover:bg-[#a3c2c2] hover:text-[#070a0a] transition ${isActive ? "bg-[#a3c2c2] text-[#070a0a]" : ""
                                }`
                            }
                        >
                            Login
                        </NavLink>
                    ) : (
                        <img
                            src={user.photoURL || "https://i.ibb.co/0jqHpnp/default-avatar.png"}
                            alt={user.displayName || "User"}
                            className="h-10 w-10 rounded-full cursor-pointer border-2 border-[#a3c2c2]"
                            onClick={handleProfileClick}
                        />
                    )}
                </div>
            )}
        </header>
    );
};

export default Navbar;

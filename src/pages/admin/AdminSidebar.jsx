// src/admin/AdminSidebar.jsx
import React, { useState } from "react";
import { Link, NavLink } from "react-router"; // ✅ should be react-router-dom
import {
    FaTachometerAlt,
    FaProjectDiagram,
    FaUsers,
    FaCog,
    FaBars,
    FaTimes,
} from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";

const AdminSidebar = () => {
    const [isOpen, setIsOpen] = useState(true);
    const [mobileOpen, setMobileOpen] = useState(false);
    const { user } = useAuth();

    const navItems = [
        { name: "Admin Overview", path: "/admin", icon: <FaTachometerAlt /> },
        { name: "Project Management", path: "/admin/projects", icon: <FaProjectDiagram /> },
        { name: "User Management", path: "/admin/users", icon: <FaUsers /> },
        { name: "System Settings", path: "/admin/settings", icon: <FaCog /> },
    ];

    return (
        <>
            {/* 🌐 Desktop Sidebar */}
            <aside
                className={`hidden md:flex fixed top-0 left-0 h-screen flex-col transition-all duration-300 shadow-lg 
                ${isOpen ? "w-64" : "w-16"}`}
                style={{ backgroundColor: "#435064" }}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-4">
                    {isOpen && (
                        <Link to="/">
                            <h1 className="text-xl font-bold text-[#a3c2c2]">OS Finder</h1>
                        </Link>
                    )}
                    <button onClick={() => setIsOpen(!isOpen)} className="text-[#e1ebea]">
                        {isOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex flex-col gap-3 mt-6 px-2">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.name === "Admin Overview"}
                            className={({ isActive }) =>
                                `flex items-center gap-3 p-2 rounded-lg transition-all duration-200 ${isActive
                                    ? "bg-[#727ba1] text-[#e1ebea]"
                                    : "hover:text-[#a3c2c2] text-[#e1ebea]"
                                }`
                            }
                        >
                            {item.icon} {isOpen && <span>{item.name}</span>}
                        </NavLink>
                    ))}
                </nav>

                {/* Footer */}
                <div className="mt-auto p-4 border-t border-[#1f2628] text-sm text-gray-400">
                    <div className="mb-2">Logged in as:</div>
                    <div className="flex items-center gap-2">
                        <img
                            src={user?.photoURL || "/default-admin-avatar.png"}
                            alt="Admin"
                            className="w-8 h-8 rounded-full"
                        />
                        {isOpen && (
                            <div>
                                <div className="text-white font-medium">Admin</div>
                                <div className="text-xs">{user.email}</div>
                            </div>
                        )}
                    </div>
                </div>
            </aside>

            {/* 📱 Mobile Navbar */}
            <div className="md:hidden fixed top-0 left-0 w-full flex justify-between items-center p-4 z-50 bg-[#435064] shadow">
                <h1 className="text-xl font-bold text-[#a3c2c2]">OS Finder</h1>
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="text-2xl text-[#e1ebea]"
                >
                    {mobileOpen ? <FaTimes /> : <FaBars />}
                </button>
            </div>

            {/* 📱 Mobile Sidebar */}
            {mobileOpen && (
                <aside className="md:hidden fixed top-16 left-0 w-3/4 h-screen bg-[#435064] p-6 z-40 shadow-lg">
                    <nav className="flex flex-col gap-4">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.name === "Admin Overview"}
                                onClick={() => setMobileOpen(false)}
                                className={({ isActive }) =>
                                    `flex items-center gap-2 p-2 rounded-lg transition-all duration-200 ${isActive
                                        ? "bg-[#727ba1] text-[#e1ebea]"
                                        : "hover:text-[#a3c2c2] text-[#e1ebea]"
                                    }`
                                }
                            >
                                {item.icon} <span>{item.name}</span>
                            </NavLink>
                        ))}
                    </nav>
                </aside>
            )}
        </>
    );
};

export default AdminSidebar;

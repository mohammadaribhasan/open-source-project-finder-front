// src/layouts/DashboardLayout.jsx
import React, { useState } from "react";
import { Link, NavLink, Outlet } from "react-router";
import { FaBars, FaTimes, FaHome, FaProjectDiagram, FaChartBar, FaCog, FaPlus } from "react-icons/fa";
import { FaClover } from "react-icons/fa6";

const DashboardLayout = () => {
    const [isOpen, setIsOpen] = useState(true); // sidebar open on md+
    const [mobileOpen, setMobileOpen] = useState(false); // sidebar toggle on mobile

    const navItems = [
        { name: "Overview", path: "/dashboard", icon: <FaHome /> },
        { name: "Saved Projects", path: "/dashboard/projects", icon: <FaProjectDiagram /> },
        { name: "Add Project", path: "/dashboard/add-project", icon: <FaPlus /> },
        { name: "Contributions", path: "/dashboard/contributions", icon: <FaChartBar /> },
        { name: "Settings", path: "/dashboard/settings", icon: <FaCog /> },
        { name: "Admin", path: "/admin", icon: <FaClover /> },
    ];

    return (
        <div className="flex min-h-screen bg-[#070a0a] text-[#e1ebea]">
            {/* Desktop Sidebar */}
            <aside
                className={`hidden md:flex fixed top-0 left-0 h-screen flex-col transition-all duration-300 shadow-lg ${isOpen ? "w-64" : "w-16"}`}
                style={{ backgroundColor: "#435064" }}
            >
                <div className="flex items-center justify-between p-4">
                    {isOpen && <Link to="/"> <h1 className="text-xl font-bold text-[#a3c2c2]">OS Finder</h1></Link>}
                    <button onClick={() => setIsOpen(!isOpen)} className="text-[#e1ebea]">
                        {isOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>

                <nav className="flex flex-col gap-3 mt-6 px-2">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.name === "Overview"}
                            className={({ isActive }) =>
                                `flex items-center gap-3 p-2 rounded-lg transition ${isActive ? "bg-[#727ba1] text-[#e1ebea]" : "hover:text-[#a3c2c2]"}`
                            }
                        >
                            {item.icon} {isOpen && item.name}
                        </NavLink>
                    ))}
                </nav>
            </aside>

            {/* Mobile Navbar */}
            <div className="md:hidden fixed top-0 left-0 w-full flex justify-between items-center p-4 z-50 bg-[#435064] shadow">
                <h1 className="text-xl font-bold text-[#a3c2c2]">OS Finder</h1>
                <button onClick={() => setMobileOpen(!mobileOpen)} className="text-2xl text-[#e1ebea]">
                    {mobileOpen ? <FaTimes /> : <FaBars />}
                </button>
            </div>

            {/* Mobile Sidebar */}
            {mobileOpen && (
                <aside className="md:hidden fixed top-16 left-0 w-3/4 h-screen bg-[#435064] p-6 z-40 shadow-lg">
                    <nav className="flex flex-col gap-4">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.name === "Overview"}
                                onClick={() => setMobileOpen(false)}
                                className={({ isActive }) =>
                                    `flex items-center gap-2 p-2 rounded-lg transition ${isActive ? "bg-[#727ba1] text-[#e1ebea]" : "hover:text-[#a3c2c2]"}`
                                }
                            >
                                {item.icon} {item.name}
                            </NavLink>
                        ))}
                    </nav>
                </aside>
            )}

            {/* Main Content */}
            <main className={`flex-1 p-6 mt-16 md:mt-0 ${isOpen ? "md:ml-64" : "md:ml-16"}`}>
                <Outlet />
            </main>
        </div>
    );
};

export default DashboardLayout;

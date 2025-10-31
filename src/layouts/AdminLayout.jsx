// src/admin/AdminLayout.jsx
import React, { useState } from "react";
import AdminSidebar from "../pages/admin/AdminSidebar";
import { NavLink, Outlet } from "react-router";

const AdminLayout = () => {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <div className="min-h-screen bg-[#070a0a] text-[#e1ebea]">
            <AdminSidebar collapsed={collapsed} setCollapsed={setCollapsed} />

            {/* Content area */}
            <div
                className={`min-h-screen transition-all duration-300 md:pl-${collapsed ? "20" : "64"}`}
                style={{ marginLeft: collapsed ? 64 : 256 }}
            >

                {/* Main content wrapper (adds top padding for header) */}
                <main className="pt-20 px-6 pb-10">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;

import React from "react";
import { Outlet, useLocation } from "react-router";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";

const RootLayout = () => {
    const location = useLocation();

    // Paths where navbar/footer should be hidden
    const hideLayoutFor = ["/login", "/register", "/forgot-password"];
    const isDashboard = location.pathname.startsWith("/dashboard");
    const isAdmin = location.pathname.startsWith("/admin");

    const hideNavbarFooter =
        hideLayoutFor.includes(location.pathname) || isDashboard || isAdmin;

    return (
        <div
            className="min-h-screen flex flex-col font-sans"
            style={{ backgroundColor: "#070a0a", color: "#e1ebea" }}
        >
            {!hideNavbarFooter && <Navbar />}
            <main className="flex-1 p-6 min-h-screen">
                <Outlet />
            </main>
            {!hideNavbarFooter && <Footer />}
        </div>
    );
};

export default RootLayout;

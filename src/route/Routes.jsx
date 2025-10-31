// src/routes/router.jsx
import React from "react";
import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayouts";
import DashboardLayout from "../layouts/DashboardLayout";
import AdminLayout from "../layouts/AdminLayout";
import PrivateRoute from "./PrivateRoute";
import AdminRoute from "../pages/admin/AdminRoutes";

// Public Pages
import Home from "../pages/Home";
import Register from "../pages/Register";
import Login from "../pages/Login";
import NotFound from "../pages/NotFound";
import ForgotPassword from "../pages/ForgotPassword";
import LearnPage from "../pages/LearnPage";

// Private Pages
import Projects from "../pages/Projects";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Inspiration from "../pages/Inspiration";
import ProjectDetails from "../pages/ProjectDetails";

// User Dashboard Pages
import Overview from "../pages/dashboard/Overview";
import SavedProjects from "../pages/dashboard/SavedProjects";
import Contributions from "../pages/dashboard/Contributions";
import Settings from "../pages/dashboard/Settings";
import AddProject from "../pages/dashboard/AddProject";

// Admin Dashboard Pages
import AdminOverview from "../pages/admin/AdminOverview";
import ProjectManagement from "../pages/admin/ProjectsAdmin";
import UserManagement from "../pages/admin/UsersAdmin";
import SystemSettings from "../pages/admin/SettingsAdmin";

const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        children: [
            { index: true, element: <Home /> },
            { path: "register", element: <Register /> },
            { path: "login", element: <Login /> },
            { path: "forgot-password", element: <ForgotPassword /> },
            { path: "learn", element: <LearnPage /> },

            // Protected Routes
            {
                element: <PrivateRoute />,
                children: [
                    { path: "projects", element: <Projects /> },
                    { path: "about", element: <About /> },
                    { path: "contact", element: <Contact /> },
                    { path: "inspiration", element: <Inspiration /> },
                    { path: "projects/:id", element: <ProjectDetails /> },

                    // User Dashboard
                    {
                        path: "dashboard",
                        element: <DashboardLayout />,
                        children: [
                            { index: true, element: <Overview /> },
                            { path: "projects", element: <SavedProjects /> },
                            { path: "contributions", element: <Contributions /> },
                            { path: "settings", element: <Settings /> },
                            { path: "add-project", element: <AddProject /> },
                        ],
                    },
                ],
            },

            // 🔐 Admin Dashboard Routes
            {
                path: "/admin",
                element: <AdminLayout />,
                children: [
                    {
                        element: <AdminRoute />,  // Protect all child routes
                        children: [
                            { index: true, element: <AdminOverview /> },
                            { path: "projects", element: <ProjectManagement /> },
                            { path: "users", element: <UserManagement /> },
                            { path: "settings", element: <SystemSettings /> },
                        ],
                    },
                ],
            },
        ],
    },
    { path: "*", element: <NotFound /> },
]);

export default router;

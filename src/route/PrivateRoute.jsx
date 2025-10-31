// src/routes/PrivateRoute.jsx
import React from "react";
import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";
import { Quantum } from "ldrs/react";

const PrivateRoute = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>

                <Quantum
                    size="45"
                    speed="1.75"
                    color="black"
                />

            </div>
        );
    }

    if (!user) {
        return <Navigate to="/register" replace />;
    }

    return <Outlet />;
};

export default PrivateRoute;

import React from "react";
import { Navigate } from "react-router-dom";

function PrivateRoute({ children, role }) {

    const token = localStorage.getItem("token");

    const user = JSON.parse(localStorage.getItem("user"));

    // Check if user is logged in
    if (!token) {

        return <Navigate to="/login" replace />;

    }

    // Check role if provided
    if (role && user?.role !== role) {

        return <Navigate to="/" replace />;

    }

    return children;

}

export default PrivateRoute;
import React from "react";
import { Navigate } from "react-router-dom";

// Simple redirect to login since it's a duplicate
export default function SignIn() {
    return <Navigate to="/login" replace />;
}

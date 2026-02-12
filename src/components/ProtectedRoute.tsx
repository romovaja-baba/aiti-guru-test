import { Navigate, useLocation } from "react-router-dom";
import { tokenService } from "../config/axios";
import type { JSX } from "react";

interface ProtectedRouteProps {
    children: JSX.Element;
}

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
    const token = tokenService.getToken();
    const location = useLocation();

    if (!token) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return children;
};

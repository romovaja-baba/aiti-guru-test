import { QueryClientProvider } from "@tanstack/react-query";
import "./App.css";
import { Auth } from "./components/Auth";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Products } from "./components/Products";
import { queryClient } from "./config/axios";
import { ProtectedRoute } from "./components/ProtectedRoute";

export default function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <Routes>
                    <Route
                        path="/"
                        element={
                            <ProtectedRoute>
                                <Products />
                            </ProtectedRoute>
                        }
                    />
                    <Route path="/login" element={<Auth />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </BrowserRouter>
        </QueryClientProvider>
    );
}

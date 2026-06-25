import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Spinner } from "./Spinner";
import type { JSX } from "react";

export function PrivateRoute({ children }: { children: JSX.Element }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <Spinner label="Cargando sesion..." />;

  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

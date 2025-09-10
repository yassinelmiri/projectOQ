import { Navigate } from "react-router-dom";

interface PrivateRouteProps {
  children: JSX.Element;
}

export default function PrivateRoute({ children }: PrivateRouteProps) {
  const token = localStorage.getItem("token");

  // Si pas de token → redirection vers login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function RoleRedirect() {
  const { user } = useAuth();
  const role = user?.role;

  if (role === "student") return <Navigate to="/students" replace />;
  if (role === "teacher") return <Navigate to="/teachers" replace />;
  if (role === "admin") return <Navigate to="/admin/managements" replace />;

  return <Navigate to="/login" replace />;
}

export default RoleRedirect;


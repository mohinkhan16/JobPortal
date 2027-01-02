import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, Role, roles }) {
  const token = localStorage.getItem("token");

  let user;
  try {
    user = JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    user = null;
  }

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  const allowedRoles = roles || (Role ? [Role] : null);
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }
  return children;
}

export default ProtectedRoute;

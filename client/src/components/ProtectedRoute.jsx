
import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({
  allowedRoles = [],
  requireSuperAdmin = false,
}) => {
  const { user, loading, isSuperAdmin } = useAuth();

  // Wait until authentication checking finishes
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-medium text-gray-600">
          Checking authentication...
        </p>
      </div>
    );
  }

  // Redirect users who are not logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Check the user's role
  if (
    allowedRoles.length > 0 &&
    !allowedRoles.includes(user.role)
  ) {
    const destination =
      user.role === "Admin"
        ? "/admin/dashboard"
        : "/student/profile";

    return <Navigate to={destination} replace />;
  }

  // Check whether the user is the Original Admin
  if (requireSuperAdmin && !isSuperAdmin) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;


import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

const GuestRoute = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080D1A] text-slate-300">
        Checking your account...
      </div>
    );
  }

  if (user) {
    if (user.role === "Admin") {
      return <Navigate to="/admin/dashboard" replace />;
    }

    if (user.role === "Student") {
      return <Navigate to="/student/profile" replace />;
    }
  }

  return <Outlet />;
};

export default GuestRoute;

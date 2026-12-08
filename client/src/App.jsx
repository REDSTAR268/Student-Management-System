
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import AuthLayout from "./components/AuthLayout";
import GuestRoute from "./components/GuestRoute";
import ProtectedRoute from "./components/ProtectedRoute";

import DashboardLayout from "./layouts/DashboardLayout";

import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import StudentProfile from "./pages/StudentProfile";
import ManageStudents from "./pages/ManageStudents";
import AdminManagement from "./pages/AdminManagement";
import StudentDetails from "./pages/StudentDetails";
import Settings from "./pages/Settings";

const NotFound = () => (
  <div className="flex min-h-screen flex-col items-center justify-center bg-[#080D1A] text-white">
    <h1 className="text-6xl font-bold text-blue-400">
      404
    </h1>

    <p className="mt-4 text-slate-400">
      Page not found.
    </p>

    <a
      href="/login"
      className="mt-6 rounded-lg bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-500"
    >
      Return to Login
    </a>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>

          {/* Guest Routes */}
          <Route element={<GuestRoute />}>
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Route>
          </Route>

          {/* Admin Routes */}
          <Route element={<ProtectedRoute allowedRoles={["Admin"]} />}>
            <Route element={<DashboardLayout />}>

              <Route
                path="/admin/dashboard"
                element={<AdminDashboard />}
              />

              <Route
                path="/admin/students"
                element={<ManageStudents />}
              />

              <Route
                path="/admin/students/:id"
                element={<StudentDetails />}
              />

              <Route
                path="/admin/settings"
                element={<Settings />}
              />

              {/* Original Admin Only */}
              <Route element={<ProtectedRoute requireSuperAdmin />}>
                <Route
                  path="/admin/accounts"
                  element={<AdminManagement />}
                />
              </Route>

            </Route>
          </Route>

          {/* Student Routes */}
          <Route element={<ProtectedRoute allowedRoles={["Student"]} />}>
            <Route element={<DashboardLayout />}>

              <Route
                path="/student/profile"
                element={<StudentProfile />}
              />

              <Route
                path="/student/settings"
                element={<Settings />}
              />

            </Route>
          </Route>

          {/* Default Routes */}
          <Route
            path="/"
            element={<Navigate to="/login" replace />}
          />

          <Route path="*" element={<NotFound />} />

        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

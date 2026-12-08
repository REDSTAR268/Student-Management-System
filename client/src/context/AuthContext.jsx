
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import api from "../services/api";

// Create authentication context
const AuthContext = createContext(null);

// Authentication provider
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const [token, setToken] = useState(() => {
    return localStorage.getItem("sms_token");
  });

  const [loading, setLoading] = useState(true);

  // Check whether a saved login is still valid
  useEffect(() => {
    const checkAuth = async () => {
      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const response = await api.get("/auth/me");

        setUser(response.data.user);
      } catch (error) {
        console.error("Authentication check failed:", error);

        localStorage.removeItem("sms_token");
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [token]);

  // Register a new student
  const register = async (studentData) => {
    const response = await api.post(
      "/auth/register",
      studentData
    );

    const { token: newToken, user: newUser } = response.data;

    localStorage.setItem("sms_token", newToken);
    setToken(newToken);
    setUser(newUser);

    return response.data;
  };

  // Log in an existing user
  const login = async (credentials) => {
    const response = await api.post(
      "/auth/login",
      {
        email: credentials.email,
        password: credentials.password,
        role: credentials.role,
      }
    );

    const { token: newToken, user: newUser } = response.data;

    localStorage.setItem("sms_token", newToken);
    setToken(newToken);
    setUser(newUser);

    return response.data;
  };

  // Update the logged-in user's profile
  const updateProfile = async (profileData) => {
    const response = await api.put(
      "/auth/me",
      profileData
    );

    setUser(response.data.user);

    return response.data;
  };

  // Log out the current user
  const logout = () => {
    localStorage.removeItem("sms_token");
    setToken(null);
    setUser(null);
  };

  // Authentication information shared across the application
  const value = {
    user,
    token,
    loading,

    register,
    login,
    updateProfile,
    logout,

    isAuthenticated: Boolean(user),
    isAdmin: user?.role === "Admin",
    isStudent: user?.role === "Student",

    // Identify the Original Admin
    isSuperAdmin:
      user?.role === "Admin" &&
      user?.isSuperAdmin === true,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for accessing authentication
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside an AuthProvider"
    );
  }

  return context;
};

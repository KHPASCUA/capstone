import React, { createContext, useState } from "react";
import axios from "axios";

export const LoginContext = createContext();

const storedToken = localStorage.getItem("token");
if (storedToken) {
  axios.defaults.headers.common.Authorization = `Bearer ${storedToken}`;
}

const frontendRoleToBackendRole = (role) => {
  const roleMap = {
    Admin: "administrator",
    Administrator: "administrator",
    admin: "administrator",
    Receptionist: "receptionist",
    receptionist: "receptionist",
    Cashier: "cashier",
    cashier: "cashier",
    Veterinary: "veterinary",
    veterinary: "veterinary",
    Customer: "customer",
    customer: "customer",
  };

  return roleMap[role] || "customer";
};

const normalizeRole = (role) => {
  const roleMap = {
    administrator: "Administrator",
    receptionist: "Receptionist",
    cashier: "Cashier",
    veterinary: "Veterinary",
    customer: "Customer",
  };

  return roleMap[(role || "").toLowerCase()] || "Customer";
};

const dashboardPathForRole = (role) => {
  const pathMap = {
    Administrator: "/admin",
    Receptionist: "/receptionist",
    Cashier: "/cashier",
    Veterinary: "/veterinary",
    Customer: "/dashboard",
  };

  return pathMap[role] || "/dashboard";
};

export function LoginProvider({ children }) {
  const [loginHistory, setLoginHistory] = useState([
    { id: 1, user: "Admin User", role: "Administrator", status: "Success", time: "2026-02-25 09:30 AM" },
    { id: 2, user: "Sarah Johnson", role: "Receptionist", status: "Success", time: "2026-02-25 08:15 AM" },
    { id: 3, user: "Mike Wilson", role: "Manager", status: "Failed", time: "2026-02-24 05:30 PM" },
  ]);

  // ✅ Store current user info
  const [currentUser, setCurrentUser] = useState(() => {
    const storedUser = localStorage.getItem("currentUser");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  // ✅ Login function
  const login = async (email, password, selectedRole = null) => {
    try {
      const payload = { email, password };

      if (selectedRole) {
        payload.role = frontendRoleToBackendRole(selectedRole);
      }

      const response = await axios.post('/api/login', payload, {
        headers: {
          Accept: "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
      });
      const { user, token } = response.data;
      const normalizedUser = {
        ...user,
        backendRole: user.role,
        role: normalizeRole(user.role),
      };

      setCurrentUser(normalizedUser);
      localStorage.setItem("currentUser", JSON.stringify(normalizedUser));
      localStorage.setItem("token", token);
      axios.defaults.headers.common.Authorization = `Bearer ${token}`;
      addLoginEvent({ user: normalizedUser.name, role: normalizedUser.role, status: "Success" });

      return {
        success: true,
        user: normalizedUser,
        redirectPath: dashboardPathForRole(normalizedUser.role),
      };
    } catch (error) {
      addLoginEvent({ user: email, role: "Unknown", status: "Failed" });
      const validationErrors = error.response?.data?.errors;
      const firstValidationError = validationErrors
        ? Object.values(validationErrors)[0]?.[0]
        : null;

      return {
        success: false,
        error: validationErrors?.email?.[0] || 
               validationErrors?.password?.[0] || 
               "Invalid email or password. Please check your credentials and try again.",
      };
    }
  };

  const register = async (formData) => {
    try {
      const response = await axios.post(
        '/api/register',
        {
          ...formData,
        },
        {
          headers: {
            Accept: "application/json",
            "X-Requested-With": "XMLHttpRequest",
          },
        }
      );
      const { user, token } = response.data;
      const normalizedUser = {
        ...user,
        backendRole: user.role,
        role: normalizeRole(user.role),
      };

      setCurrentUser(normalizedUser);
      localStorage.setItem("currentUser", JSON.stringify(normalizedUser));
      localStorage.setItem("token", token);
      axios.defaults.headers.common.Authorization = `Bearer ${token}`;
      addLoginEvent({ user: normalizedUser.name, role: normalizedUser.role, status: "Success" });

      return {
        success: true,
        user: normalizedUser,
        redirectPath: dashboardPathForRole(normalizedUser.role),
      };
    } catch (error) {
      const validationErrors = error.response?.data?.errors;
      const firstValidationError = validationErrors
        ? Object.values(validationErrors)[0]?.[0]
        : null;

      return {
        success: false,
        error: firstValidationError || error.response?.data?.message || "Registration failed",
      };
    }
  };

  const updateCurrentUser = async (updatedFields) => {
    if (!currentUser?.id) {
      return { success: false, error: "No logged in user." };
    }

    try {
      const response = await axios.put(
        `/api/users/${currentUser.id}`,
        {
          name: updatedFields.name,
          email: updatedFields.email,
          phone: updatedFields.phone || null,
          role: currentUser.backendRole || frontendRoleToBackendRole(currentUser.role),
          status: "Active",
        },
        {
          headers: {
            Accept: "application/json",
            "X-Requested-With": "XMLHttpRequest",
          },
        }
      );

      const normalizedUser = {
        ...currentUser,
        ...response.data,
        backendRole: currentUser.backendRole || frontendRoleToBackendRole(currentUser.role),
      };

      setCurrentUser(normalizedUser);
      localStorage.setItem("currentUser", JSON.stringify(normalizedUser));

      return { success: true, user: normalizedUser };
    } catch (error) {
      const validationErrors = error.response?.data?.errors;
      const firstValidationError = validationErrors
        ? Object.values(validationErrors)[0]?.[0]
        : null;

      return {
        success: false,
        error: firstValidationError || error.response?.data?.message || "Profile update failed",
      };
    }
  };

  // ✅ Logout function
  const logout = () => {
    const user = currentUser;
    if (user) {
      addLogoutEvent(user.name, user.role);
    }

    axios.post("/api/logout").catch(() => {});
    setCurrentUser(null);
    localStorage.removeItem("currentUser");
    localStorage.removeItem("token");
    delete axios.defaults.headers.common.Authorization;
  };

  // ✅ Add login event
  const addLoginEvent = (event) => {
    const newEvent = { id: loginHistory.length + 1, ...event, time: new Date().toLocaleString() };
    setLoginHistory((prev) => [...prev, newEvent]);
  };

  // ✅ Add logout event
  const addLogoutEvent = (user, role) => {
    const newEvent = {
      id: loginHistory.length + 1,
      user,
      role,
      status: "Logout",
      time: new Date().toLocaleString(),
    };
    setLoginHistory((prev) => [...prev, newEvent]);
  };

  // ✅ Load user from localStorage on refresh
  return (
    <LoginContext.Provider
      value={{
        loginHistory,
        currentUser,
        login,
        register,
        updateCurrentUser,
        logout,
        userInfo: currentUser, // ✅ alias for compatibility
        addLoginEvent,
        addLogoutEvent,
      }}
    >
      {children}
    </LoginContext.Provider>
  );
}

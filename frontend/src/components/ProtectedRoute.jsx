import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { LoginContext } from "../context/LoginContext";

function ProtectedRoute({ children, allowedRoles }) {
  const { currentUser } = useContext(LoginContext);

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    const normalized = allowedRoles.map((r) => r.toLowerCase());
    if (!normalized.includes((currentUser.role || "").toLowerCase())) {
      return <Navigate to="/login" replace />;
    }
  }

  return children;
}

export default ProtectedRoute;

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// ✅ Context Providers
import { LoginProvider } from "./context/LoginContext";
import { DarkModeProvider } from "./context/DarkModeContext";
import { PayrollProvider } from "./components/payroll/PayrollContext";
import { UserProvider } from "./context/UserContext";
import { HotelProvider } from "./context/HotelContext";
import { InventoryProvider } from "./context/InventoryContext";
import { GroomingProvider } from "./context/GroomingContext";
import { SalesProvider } from "./context/SalesContext";
import { VeterinaryProvider } from "./context/VeterinaryContext";

// ✅ Components
import ProtectedRoute from "./components/ProtectedRoute";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import ForgotPassword from "./components/ForgotPassword";
import Landing from "./components/Landing";
import FloatingChatbot from "./components/FloatingChatbot";

// ✅ Dashboards
import AdminDashboard from "./dashboards/AdminDashboard";
import ReceptionistDashboard from "./dashboards/ReceptionistDashboard";
import CashierDashboard from "./dashboards/CashierDashboard";
import VeterinaryDashboard from "./dashboards/VeterinaryDashboard";
import CustomerDashboard from "./dashboards/CustomerDashboard";

function App() {
  return (
    <DarkModeProvider>
      <LoginProvider>
        <PayrollProvider>
          <UserProvider>
            <HotelProvider>
              <InventoryProvider>
                <GroomingProvider>
                  <SalesProvider>
                    <VeterinaryProvider>
                      <Router>
                        <Routes>
                          {/* Public Routes */}
                          <Route path="/" element={<Landing />} />
                          <Route path="/login" element={<LoginForm />} />
                          <Route path="/register" element={<RegisterForm />} />
                          <Route path="/forgot-password" element={<ForgotPassword />} />

                          {/* Protected Routes */}
                          <Route
                            path="/admin"
                            element={
                              <ProtectedRoute allowedRoles={["Administrator"]}>
                                <AdminDashboard />
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/receptionist"
                            element={
                              <ProtectedRoute allowedRoles={["Receptionist"]}>
                                <ReceptionistDashboard />
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/cashier"
                            element={
                              <ProtectedRoute allowedRoles={["Cashier"]}>
                                <CashierDashboard />
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/veterinary"
                            element={
                              <ProtectedRoute allowedRoles={["Veterinary"]}>
                                <VeterinaryDashboard />
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/dashboard"
                            element={
                              <ProtectedRoute allowedRoles={["Customer"]}>
                                <CustomerDashboard />
                              </ProtectedRoute>
                            }
                          />
                        </Routes>
                        <FloatingChatbot />
                      </Router>
                    </VeterinaryProvider>
                  </SalesProvider>
                </GroomingProvider>
              </InventoryProvider>
            </HotelProvider>
          </UserProvider>
        </PayrollProvider>
      </LoginProvider>
    </DarkModeProvider>
  );
}

export default App;

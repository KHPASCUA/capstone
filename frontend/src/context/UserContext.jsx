import React, { createContext, useEffect, useState } from "react";
import axios from "axios";

export const UserContext = createContext();

const REQUEST_CONFIG = {
  headers: {
    Accept: "application/json",
    "X-Requested-With": "XMLHttpRequest",
  },
};

export function UserProvider({ children }) {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const response = await axios.get("/api/users", REQUEST_CONFIG);
    setUsers(response.data);
  };

  const addUser = async (newUser) => {
    const response = await axios.post("/api/users", newUser, REQUEST_CONFIG);
    setUsers((prev) => [...prev, response.data]);
    return response.data;
  };

  const roleLabelToValue = (role) => {
    const roleMap = {
      Administrator: "administrator",
      Receptionist: "receptionist",
      Cashier: "cashier",
      Veterinary: "veterinary",
      Customer: "customer",
    };

    return roleMap[role] || "customer";
  };

  const updateUser = async (updatedUser) => {
    const response = await axios.put(
      `/api/users/${updatedUser.id}`,
      {
        ...updatedUser,
        role: roleLabelToValue(updatedUser.role),
      },
      REQUEST_CONFIG
    );

    setUsers((prev) =>
      prev.map((user) => (user.id === updatedUser.id ? response.data : user))
    );
  };

  const deleteUser = async (id) => {
    await axios.delete(`/api/users/${id}`, REQUEST_CONFIG);
    setUsers((prev) => prev.filter((user) => user.id !== id));
  };

  useEffect(() => {
    axios
      .get("/api/users", REQUEST_CONFIG)
      .then((response) => setUsers(response.data))
      .catch((error) => {
        console.error("Failed to load users:", error);
      });
  }, []);

  return (
    <UserContext.Provider value={{ users, addUser, updateUser, deleteUser, fetchUsers }}>
      {children}
    </UserContext.Provider>
  );
}

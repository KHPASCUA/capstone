import React, { createContext, useEffect, useState } from "react";
import axios from "axios";

export const GroomingContext = createContext();

const REQUEST_CONFIG = {
  headers: {
    Accept: "application/json",
    "X-Requested-With": "XMLHttpRequest",
  },
};

export const GROOMING_SERVICES = [
  { value: "Full Groom", label: "Full Groom - PHP 800", price: 800 },
  { value: "Bath & Nail Trim", label: "Bath & Nail Trim - PHP 500", price: 500 },
  { value: "Basic Bath", label: "Basic Bath - PHP 350", price: 350 },
];

const isGroomingService = (serviceType) =>
  GROOMING_SERVICES.some((service) => service.value === serviceType);

const extractDatePart = (value) => String(value).slice(0, 10);
const extractTimePart = (value) => String(value).slice(11, 16);

const mapAppointment = (appointment) => ({
  id: appointment.id,
  petId: appointment.pet_id,
  userId: appointment.pet?.owner?.id ?? "",
  customer: appointment.pet?.owner?.name ?? "Unknown Customer",
  petName: appointment.pet?.name ?? "Unknown Pet",
  petType: appointment.pet?.species ?? "Unknown",
  service: appointment.service_type ?? "",
  date: extractDatePart(appointment.appointment_date),
  time: extractTimePart(appointment.appointment_date),
  status: appointment.status ?? "Pending",
  price: Number(appointment.fee ?? 0),
  notes: appointment.notes ?? "",
});

export function GroomingProvider({ children }) {
  const [groomingAppointments, setGroomingAppointments] = useState([]);
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchGroomingData = async () => {
    setLoading(true);

    try {
      const [appointmentsResponse, petsResponse] = await Promise.all([
        axios.get("/api/appointments", REQUEST_CONFIG),
        axios.get("/api/pets", REQUEST_CONFIG),
      ]);

      const groomingOnly = (appointmentsResponse.data ?? [])
        .filter((appointment) => isGroomingService(appointment.service_type))
        .map(mapAppointment)
        .sort((a, b) => new Date(`${b.date}T${b.time}`) - new Date(`${a.date}T${a.time}`));

      setGroomingAppointments(groomingOnly);
      setPets(petsResponse.data ?? []);
    } catch (error) {
      console.error("Failed to load grooming data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGroomingData();
  }, []);

  const addAppointment = async (appointment) => {
    const response = await axios.post(
      "/api/appointments",
      {
        pet_id: appointment.petId,
        appointment_date: `${appointment.date} ${appointment.time}`,
        service_type: appointment.service,
        notes: appointment.notes || "",
        status: appointment.status || "Pending",
        fee: appointment.price,
      },
      REQUEST_CONFIG
    );

    const mapped = mapAppointment(response.data);
    setGroomingAppointments((prev) => [mapped, ...prev]);
    return mapped;
  };

  const updateAppointment = async (updated) => {
    const response = await axios.put(
      `/api/appointments/${updated.id}`,
      {
        pet_id: updated.petId,
        appointment_date: `${updated.date} ${updated.time}`,
        service_type: updated.service,
        notes: updated.notes || "",
        status: updated.status,
        fee: updated.price,
      },
      REQUEST_CONFIG
    );

    const mapped = mapAppointment(response.data);
    setGroomingAppointments((prev) =>
      prev.map((appointment) => (appointment.id === mapped.id ? mapped : appointment))
    );
    return mapped;
  };

  const deleteAppointment = async (id) => {
    await axios.delete(`/api/appointments/${id}`, REQUEST_CONFIG);
    setGroomingAppointments((prev) => prev.filter((appointment) => appointment.id !== id));
  };

  const customerPetsForUser = (userId) =>
    pets.filter((pet) => Number(pet.owner_id) === Number(userId));

  return (
    <GroomingContext.Provider
      value={{
        groomingAppointments,
        pets,
        loading,
        groomingServices: GROOMING_SERVICES,
        refreshGroomingData: fetchGroomingData,
        customerPetsForUser,
        addAppointment,
        updateAppointment,
        deleteAppointment,
      }}
    >
      {children}
    </GroomingContext.Provider>
  );
}

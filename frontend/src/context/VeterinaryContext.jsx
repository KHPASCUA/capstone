import React, { createContext, useEffect, useState } from "react";
import axios from "axios";

export const VeterinaryContext = createContext();

const REQUEST_CONFIG = {
  headers: {
    Accept: "application/json",
    "X-Requested-With": "XMLHttpRequest",
  },
};

const extractDatePart = (value) => String(value).slice(0, 10);

const extractTimePart = (value) => String(value).slice(11, 16);

const formatTime = (value) => {
  const time = String(value).slice(0, 5);
  if (!time || !time.includes(":")) {
    return null;
  }

  const [hour, minute] = time.split(":").map(Number);
  const date = new Date();
  date.setHours(hour, minute, 0, 0);

  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const calculateDuration = (timeIn, timeOut) => {
  if (!timeIn || !timeOut) {
    return null;
  }

  const [inHour, inMinute] = timeIn.split(":").map(Number);
  const [outHour, outMinute] = timeOut.split(":").map(Number);
  const inDate = new Date();
  const outDate = new Date();
  inDate.setHours(inHour, inMinute);
  outDate.setHours(outHour, outMinute);

  const diffMinutes = Math.floor((outDate - inDate) / 60000);
  return Number.isFinite(diffMinutes) && diffMinutes >= 0 ? `${diffMinutes} min` : null;
};

const mapAppointment = (appointment) => ({
  id: appointment.id,
  petId: appointment.pet_id,
  customerId: appointment.pet?.owner?.id ?? null,
  customer: appointment.pet?.owner?.name ?? "Unknown Owner",
  pet: appointment.pet?.name ?? "Unknown Pet",
  type: appointment.service_type ?? "-",
  date: extractDatePart(appointment.appointment_date),
  time: formatTime(extractTimePart(appointment.appointment_date)),
  reason: appointment.notes ?? "",
  status: appointment.status ?? "Pending",
  fee: Number(appointment.fee ?? 0),
  diagnosis: appointment.diagnosis ?? "",
  treatment: appointment.treatment ?? "",
  timeIn: appointment.time_in ? formatTime(appointment.time_in) : null,
  timeOut: appointment.time_out ? formatTime(appointment.time_out) : null,
  records: appointment.records ?? [],
});

const mapMedicalRecord = (record) => {
  let parsedRecords = [];
  if (record.notes) {
    try {
      parsedRecords = JSON.parse(record.notes);
    } catch {
      parsedRecords = [];
    }
  }

  return {
    id: record.id,
    petName: record.pet?.name ?? "Unknown Pet",
    petProfile: {
      type: record.pet?.species ?? "-",
      breed: record.pet?.breed ?? "-",
      sex: record.pet?.sex ?? "-",
      color: record.pet?.color ?? "-",
      birthdate: record.pet?.birthdate ?? "-",
      age:
        record.pet?.age_unit === "newborn"
          ? "Newborn"
          : record.pet?.age !== null && record.pet?.age !== undefined
            ? `${record.pet.age} ${record.pet.age_unit || "years"}`
            : "-",
      notes: record.pet?.notes ?? "",
    },
    owner: record.pet?.owner?.name ?? "Unknown Owner",
    lastVisit: record.record_date,
    diagnosis: record.diagnosis ?? "",
    treatment: record.treatment ?? "",
    fee: parsedRecords.reduce((sum, item) => sum + Number(item.price || 0), 0),
    time: null,
    timeIn: null,
    timeOut: null,
    duration: null,
    records: parsedRecords,
  };
};

const buildCustomers = (pets, appointments, medicalHistory) => {
  const grouped = new Map();

  const formatAge = (pet) => {
    const ageUnit = pet.age_unit || "years";

    if (ageUnit === "newborn") {
      return "Newborn";
    }

    if (pet.age === null || pet.age === undefined || pet.age === "") {
      return "-";
    }

    return `${pet.age} ${ageUnit}`;
  };

  pets.forEach((pet) => {
    const owner = pet.owner;
    if (!owner) {
      return;
    }

    const existing = grouped.get(owner.id) ?? {
      id: owner.id,
      name: owner.name,
      email: owner.email,
      contact: owner.phone || owner.email || "N/A",
      pets: [],
    };

    const petAppointments = appointments
      .filter((appointment) => appointment.petId === pet.id)
      .sort((a, b) => new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`));

    const petHistory = medicalHistory
      .filter((record) => record.petName === pet.name && record.owner === owner.name)
      .sort((a, b) => new Date(b.lastVisit) - new Date(a.lastVisit));

    existing.pets.push({
      id: pet.id,
      name: pet.name,
      type: pet.species,
      breed: pet.breed,
      age: formatAge(pet),
      sex: pet.sex || "-",
      color: pet.color || "-",
      birthdate: pet.birthdate || "-",
      notes: pet.notes || "",
      lastVisit: petHistory[0]?.lastVisit ?? "-",
      nextAppointment: petAppointments.find((appointment) => appointment.status !== "Completed")?.date ?? "-",
    });

    grouped.set(owner.id, existing);
  });

  return Array.from(grouped.values());
};

export const VeterinaryProvider = ({ children }) => {
  const [appointments, setAppointments] = useState([]);
  const [medicalHistory, setMedicalHistory] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [pets, setPets] = useState([]);
  const [selectedPet, setSelectedPet] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const refreshVeterinaryData = async () => {
    const [appointmentsRes, petsRes, medicalRecordsRes] = await Promise.all([
      axios.get("/api/appointments", REQUEST_CONFIG),
      axios.get("/api/pets", REQUEST_CONFIG),
      axios.get("/api/medical-records", REQUEST_CONFIG),
    ]);

    const mappedAppointments = appointmentsRes.data.map(mapAppointment);
    const mappedMedicalHistory = medicalRecordsRes.data.map(mapMedicalRecord);
    const mappedCustomers = buildCustomers(petsRes.data, mappedAppointments, mappedMedicalHistory);

    setAppointments(mappedAppointments);
    setMedicalHistory(mappedMedicalHistory);
    setCustomers(mappedCustomers);
    setPets(petsRes.data);
  };

  useEffect(() => {
    refreshVeterinaryData().catch((error) => {
      console.error("Failed to load veterinary data:", error);
    });
  }, []);

  const addAppointment = async (appointment) => {
    await axios.post(
      "/api/appointments",
      {
        pet_id: appointment.petId,
        appointment_date: `${appointment.date} ${appointment.time}`,
        service_type: appointment.type,
        notes: appointment.reason,
        status: "Pending",
        fee: appointment.fee ?? 500,
      },
      REQUEST_CONFIG
    );

    await refreshVeterinaryData();
  };

  const updateAppointment = async (id, updated) => {
    const payload = {};

    if (updated.date && updated.time) {
      payload.appointment_date = `${updated.date} ${updated.time}`;
    }

    if (updated.status) {
      payload.status = updated.status;
    }

    if (updated.reason !== undefined) {
      payload.notes = updated.reason;
    }

    if (updated.type) {
      payload.service_type = updated.type;
    }

    if (updated.petId) {
      payload.pet_id = updated.petId;
    }

    if (updated.timeIn) {
      payload.time_in = new Date(`2000-01-01 ${updated.timeIn}`).toTimeString().slice(0, 5);
    }

    if (updated.timeOut) {
      payload.time_out = new Date(`2000-01-01 ${updated.timeOut}`).toTimeString().slice(0, 5);
    }

    if (updated.diagnosis !== undefined) {
      payload.diagnosis = updated.diagnosis;
    }

    if (updated.treatment !== undefined) {
      payload.treatment = updated.treatment;
    }

    if (updated.fee !== undefined) {
      payload.fee = updated.fee;
    }

    if (updated.records !== undefined) {
      payload.records = updated.records;
    }

    await axios.put(`/api/appointments/${id}`, payload, REQUEST_CONFIG);
    await refreshVeterinaryData();
  };

  const deleteAppointment = async (id) => {
    await axios.delete(`/api/appointments/${id}`, REQUEST_CONFIG);
    await refreshVeterinaryData();
  };

  const deleteMedicalRecord = async (id) => {
    await axios.delete(`/api/medical-records/${id}`, REQUEST_CONFIG);
    await refreshVeterinaryData();
  };

  const addCustomer = async (customer) => {
    const userResponse = await axios.post(
      "/api/users",
      {
        name: customer.name,
        email: customer.email,
        phone: customer.contact,
        password: customer.password || "password123",
        role: "customer",
      },
      REQUEST_CONFIG
    );

    const createdUser = userResponse.data;

    for (const pet of customer.pets || []) {
      await axios.post(
        "/api/pets",
        {
          name: pet.name,
          species: pet.type || "Unknown",
          breed: pet.breed || null,
          age: pet.age || null,
          age_unit: pet.age_unit || "years",
          sex: pet.sex || "unknown",
          color: pet.color || null,
          birthdate: pet.birthdate || null,
          notes: pet.notes || null,
          owner_id: createdUser.id,
        },
        REQUEST_CONFIG
      );
    }

    await refreshVeterinaryData();
  };

  const updateCustomer = async (id, updated) => {
    const existingCustomer = customers.find((customer) => customer.id === id);
    if (!existingCustomer) {
      return;
    }

    await axios.put(
      `/api/users/${id}`,
      {
        id,
        name: updated.name,
        email: updated.email || existingCustomer.email,
        phone: updated.contact,
        role: "customer",
        status: "Active",
      },
      REQUEST_CONFIG
    );

    const existingPets = pets.filter((pet) => pet.owner_id === id);
    const nextPets = updated.pets || [];

    for (let index = 0; index < existingPets.length; index += 1) {
      if (nextPets[index]) {
        await axios.put(
          `/api/pets/${existingPets[index].id}`,
          {
            ...existingPets[index],
            name: nextPets[index].name,
            species: nextPets[index].type || existingPets[index].species,
            breed: nextPets[index].breed ?? existingPets[index].breed,
            age: nextPets[index].age ?? existingPets[index].age,
            age_unit: nextPets[index].age_unit ?? existingPets[index].age_unit ?? "years",
            sex: nextPets[index].sex ?? existingPets[index].sex ?? "unknown",
            color: nextPets[index].color ?? existingPets[index].color,
            birthdate: nextPets[index].birthdate ?? existingPets[index].birthdate,
            notes: nextPets[index].notes ?? existingPets[index].notes,
            owner_id: id,
          },
          REQUEST_CONFIG
        );
      } else {
        await axios.delete(`/api/pets/${existingPets[index].id}`, REQUEST_CONFIG);
      }
    }

    for (let index = existingPets.length; index < nextPets.length; index += 1) {
      await axios.post(
        "/api/pets",
        {
          name: nextPets[index].name,
          species: nextPets[index].type || "Unknown",
          breed: nextPets[index].breed || null,
          age: nextPets[index].age || null,
          age_unit: nextPets[index].age_unit || "years",
          sex: nextPets[index].sex || "unknown",
          color: nextPets[index].color || null,
          birthdate: nextPets[index].birthdate || null,
          notes: nextPets[index].notes || null,
          owner_id: id,
        },
        REQUEST_CONFIG
      );
    }

    await refreshVeterinaryData();
  };

  const deleteCustomer = async (id) => {
    await axios.delete(`/api/users/${id}`, REQUEST_CONFIG);
    await refreshVeterinaryData();
  };

  const reports = [
    { metric: "Total Appointments", value: appointments.length },
    { metric: "Completed Appointments", value: appointments.filter((a) => a.status === "Completed").length },
    { metric: "Total Revenue", value: `P${appointments.reduce((sum, a) => sum + (a.fee || 0), 0).toLocaleString()}` },
    { metric: "Total Customers", value: customers.length },
  ];

  return (
    <VeterinaryContext.Provider
      value={{
        appointments,
        medicalHistory,
        customers,
        addAppointment,
        updateAppointment,
        deleteAppointment,
        deleteMedicalRecord,
        addCustomer,
        updateCustomer,
        deleteCustomer,
        reports,
        selectedPet,
        setSelectedPet,
        selectedCustomer,
        setSelectedCustomer,
        refreshVeterinaryData,
        calculateDuration,
      }}
    >
      {children}
    </VeterinaryContext.Provider>
  );
};

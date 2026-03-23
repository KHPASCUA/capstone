import React, { createContext, useEffect, useState } from "react";
import axios from "axios";

export const HotelContext = createContext();

const ROOM_OPTIONS = [
  { value: "Standard", label: "Standard Room - PHP 900/night", nightlyRate: 900 },
  { value: "Deluxe", label: "Deluxe Room - PHP 1500/night", nightlyRate: 1500 },
  { value: "Suite", label: "Luxury Suite - PHP 2200/night", nightlyRate: 2200 },
];

const formatDatePart = (value) => {
  if (!value) {
    return "";
  }

  return String(value).split("T")[0];
};

const getNightlyRate = (roomType) =>
  ROOM_OPTIONS.find((option) => option.value === roomType)?.nightlyRate ?? 0;

const calculatePrice = (checkIn, checkOut, roomType) => {
  const nightlyRate = getNightlyRate(roomType);

  if (!checkIn || !checkOut || !nightlyRate) {
    return nightlyRate;
  }

  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  const diffInMs = end - start;
  const nights = Math.max(1, Math.ceil(diffInMs / (1000 * 60 * 60 * 24)));

  return nightlyRate * nights;
};

const mapReservation = (reservation) => ({
  id: reservation.id,
  userId: reservation.user_id,
  petId: reservation.pet_id,
  customer: reservation.user?.name ?? reservation.pet?.owner?.name ?? "Unknown Customer",
  customerEmail: reservation.user?.email ?? "",
  petName: reservation.pet?.name ?? "Unknown Pet",
  petType: reservation.pet?.species ?? "Unknown",
  room: reservation.room_type ?? "",
  roomType: reservation.room_type ?? "",
  checkIn: formatDatePart(reservation.check_in_date ?? reservation.reservation_date),
  checkOut: formatDatePart(reservation.check_out_date),
  status: (reservation.status ?? "pending").replace(/^./, (letter) => letter.toUpperCase()),
  price: Number(reservation.price ?? 0),
  specialRequests: reservation.special_requests ?? "",
});

export function HotelProvider({ children }) {
  const [hotelBookings, setHotelBookings] = useState([]);
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHotelData = async () => {
    setLoading(true);

    try {
      const [reservationResponse, petResponse] = await Promise.all([
        axios.get("/api/reservations"),
        axios.get("/api/pets"),
      ]);

      setHotelBookings((reservationResponse.data ?? []).map(mapReservation));
      setPets(petResponse.data ?? []);
    } catch (error) {
      console.error("Failed to load hotel bookings", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHotelData();
  }, []);

  const addBooking = async (booking) => {
    const payload = {
      user_id: booking.userId,
      pet_id: booking.petId,
      check_in_date: booking.checkIn,
      check_out_date: booking.checkOut,
      room_type: booking.roomType || booking.room,
      special_requests: booking.specialRequests || "",
      status: (booking.status || "Pending").toLowerCase(),
      price: booking.price || calculatePrice(booking.checkIn, booking.checkOut, booking.roomType || booking.room),
    };

    const response = await axios.post("/api/reservations", payload, {
      headers: {
        Accept: "application/json",
        "X-Requested-With": "XMLHttpRequest",
      },
    });

    const mappedReservation = mapReservation(response.data);
    setHotelBookings((prev) => [mappedReservation, ...prev]);
    return mappedReservation;
  };

  const updateBooking = async (updated) => {
    const payload = {
      user_id: updated.userId,
      pet_id: updated.petId,
      check_in_date: updated.checkIn,
      check_out_date: updated.checkOut,
      room_type: updated.roomType || updated.room,
      special_requests: updated.specialRequests || "",
      status: (updated.status || "Pending").toLowerCase(),
      price: updated.price || calculatePrice(updated.checkIn, updated.checkOut, updated.roomType || updated.room),
    };

    const response = await axios.put(`/api/reservations/${updated.id}`, payload, {
      headers: {
        Accept: "application/json",
        "X-Requested-With": "XMLHttpRequest",
      },
    });

    const mappedReservation = mapReservation(response.data);
    setHotelBookings((prev) =>
      prev.map((booking) => (booking.id === mappedReservation.id ? mappedReservation : booking))
    );

    return mappedReservation;
  };

  const deleteBooking = async (id) => {
    await axios.delete(`/api/reservations/${id}`, {
      headers: {
        Accept: "application/json",
        "X-Requested-With": "XMLHttpRequest",
      },
    });

    setHotelBookings((prev) => prev.filter((booking) => booking.id !== id));
  };

  const customerPetsForUser = (userId) =>
    pets.filter((pet) => Number(pet.owner_id) === Number(userId));

  return (
    <HotelContext.Provider
      value={{
        hotelBookings,
        pets,
        loading,
        roomOptions: ROOM_OPTIONS,
        refreshHotelData: fetchHotelData,
        customerPetsForUser,
        calculateBookingPrice: calculatePrice,
        addBooking,
        updateBooking,
        deleteBooking,
      }}
    >
      {children}
    </HotelContext.Provider>
  );
}

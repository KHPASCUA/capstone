import React, { useContext, useEffect, useMemo, useState } from "react";
import axios from "axios";
import EditPetModal from "../modals/EditPetModal";
import HistoryModal from "../modals/HistoryModal";
import AddPetModal from "../modals/AddPetModal";
import { LoginContext } from "../../context/LoginContext";

const formatDatePart = (value) => {
  if (!value) {
    return "No record yet";
  }

  return String(value).split("T")[0];
};

const formatPetAge = (pet) => {
  const ageUnit = pet.age_unit || "years";

  if (ageUnit === "newborn") {
    return "Newborn";
  }

  if (pet.age === null || pet.age === undefined || pet.age === "") {
    return "Not specified";
  }

  return `${pet.age} ${ageUnit}`;
};

function MyPetsTab() {
  const { currentUser } = useContext(LoginContext);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedPet, setSelectedPet] = useState(null);
  const [pets, setPets] = useState([]);
  const [medicalRecords, setMedicalRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!currentUser?.id) {
      return;
    }

    const loadPetData = async () => {
      setLoading(true);
      setError("");

      try {
        const [petsResponse, recordsResponse] = await Promise.all([
          axios.get("/api/pets"),
          axios.get("/api/medical-records"),
        ]);

        setPets(
          (petsResponse.data ?? []).filter((pet) => Number(pet.owner_id) === Number(currentUser.id))
        );
        setMedicalRecords(recordsResponse.data ?? []);
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Failed to load pet information.");
      } finally {
        setLoading(false);
      }
    };

    loadPetData();
  }, [currentUser?.id]);

  const petCards = useMemo(
    () =>
      pets.map((pet) => {
        const recordsForPet = medicalRecords
          .filter((record) => Number(record.pet_id) === Number(pet.id))
          .map((record) => ({
            id: record.id,
            recordDate: formatDatePart(record.record_date),
            diagnosis: record.diagnosis,
            treatment: record.treatment,
            notes: record.notes,
          }));
        const latestRecord = recordsForPet[0];

        return {
          id: pet.id,
          name: pet.name,
          breed: pet.breed || "Not specified",
          type: pet.species,
          species: pet.species,
          age: formatPetAge(pet),
          rawAge: pet.age,
          ageUnit: pet.age_unit || "years",
          sex: pet.sex || "unknown",
          color: pet.color || "Not specified",
          birthdate: pet.birthdate || "",
          notes: pet.notes || "",
          weight: pet.weight || "Not specified",
          lastCheckup: latestRecord?.recordDate || "No record yet",
          status: latestRecord?.diagnosis || "Active",
          medicalHistory: recordsForPet,
        };
      }),
    [pets, medicalRecords]
  );

  const selectedPetCard = useMemo(
    () => petCards.find((pet) => Number(pet.id) === Number(selectedPet?.id)) || null,
    [petCards, selectedPet]
  );

  const readRequestError = (requestError, fallback) => {
    const validationErrors = requestError.response?.data?.errors;
    const firstValidationError = validationErrors
      ? Object.values(validationErrors)[0]?.[0]
      : null;

    return firstValidationError || requestError.response?.data?.message || fallback;
  };

  const handleAddPet = async (formData) => {
    setSubmitting(true);
    setError("");

    try {
      const payload = {
        name: formData.name,
        breed: formData.breed,
        species: formData.species,
        age: formData.ageUnit === "newborn" || formData.age === "" ? null : Number(formData.age),
        age_unit: formData.ageUnit || "years",
        sex: formData.sex || "unknown",
        color: formData.color || null,
        birthdate: formData.birthdate || null,
        notes: formData.notes || null,
        weight: formData.weight,
        owner_id: currentUser.id,
      };

      const response = await axios.post("/api/pets", payload, {
        headers: {
          Accept: "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
      });

      setPets((prev) => [...prev, response.data]);
      setShowAddModal(false);
    } catch (requestError) {
      setError(readRequestError(requestError, "Failed to add pet."));
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdatePet = async (formData) => {
    if (!selectedPetCard) {
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const payload = {
        name: formData.name,
        breed: formData.breed,
        species: formData.species,
        age: formData.ageUnit === "newborn" || formData.age === "" ? null : Number(formData.age),
        age_unit: formData.ageUnit || "years",
        sex: formData.sex || "unknown",
        color: formData.color || null,
        birthdate: formData.birthdate || null,
        notes: formData.notes || null,
        weight: formData.weight,
        owner_id: currentUser.id,
      };

      const response = await axios.put(`/api/pets/${selectedPetCard.id}`, payload, {
        headers: {
          Accept: "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
      });

      setPets((prev) =>
        prev.map((pet) => (Number(pet.id) === Number(selectedPetCard.id) ? response.data : pet))
      );
      setSelectedPet(response.data);
      setShowEditModal(false);
    } catch (requestError) {
      setError(readRequestError(requestError, "Failed to update pet."));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeletePet = async (pet) => {
    if (!pet) {
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      await axios.delete(`/api/pets/${pet.id}`, {
        headers: {
          Accept: "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
      });

      setPets((prev) => prev.filter((item) => Number(item.id) !== Number(pet.id)));
      setMedicalRecords((prev) => prev.filter((record) => Number(record.pet_id) !== Number(pet.id)));
      setSelectedPet(null);
      setShowEditModal(false);
      setShowHistoryModal(false);
    } catch (requestError) {
      setError(readRequestError(requestError, "Failed to delete pet."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="dashboard-section my-pets-section">
      <div className="section-header-row">
        <div>
          <h3>My Pets</h3>
          <p>View your registered pets, edit their profiles, and check medical history.</p>
        </div>
        <div className="section-header-meta">
          <span className="summary-chip">{petCards.length} registered pets</span>
        </div>
      </div>
      {error ? <p className="error-message">{error}</p> : null}
      {loading ? <p>Loading pet records...</p> : null}
      <div className="pets-container">
        {petCards.map((pet) => (
          <div className="pet-card" key={pet.id}>
            <h4>{pet.name}</h4>
            <p><strong>Breed:</strong> {pet.breed}</p>
            <p><strong>Type:</strong> {pet.type}</p>
            <p><strong>Age:</strong> {pet.age}</p>
            <p><strong>Sex:</strong> {pet.sex}</p>
            <p><strong>Color:</strong> {pet.color}</p>
            <p><strong>Birthdate:</strong> {pet.birthdate || "Not specified"}</p>
            <p><strong>Weight:</strong> {pet.weight}</p>
            <p><strong>Last Checkup:</strong> {pet.lastCheckup}</p>
            <p><strong>Notes:</strong> {pet.notes || "None"}</p>
            <span className="status healthy">{pet.status}</span>
            <div className="pet-actions">
              <button className="edit-btn" onClick={() => { setSelectedPet(pet); setShowEditModal(true); }}>Edit</button>
              <button className="history-btn" onClick={() => { setSelectedPet(pet); setShowHistoryModal(true); }}>Medical History</button>
            </div>
          </div>
        ))}
      </div>
      {!loading && !petCards.length ? <p className="empty-state">No pets found yet. Add your first pet below.</p> : null}
      <button className="add-pet-btn" onClick={() => setShowAddModal(true)}>Add New Pet</button>

      {showEditModal && selectedPetCard ? (
        <EditPetModal
          pet={selectedPetCard}
          onClose={() => setShowEditModal(false)}
          onSubmit={handleUpdatePet}
          onDelete={handleDeletePet}
          submitting={submitting}
        />
      ) : null}
      {showHistoryModal && selectedPetCard ? (
        <HistoryModal
          pet={selectedPetCard}
          records={selectedPetCard.medicalHistory}
          onClose={() => setShowHistoryModal(false)}
        />
      ) : null}
      {showAddModal ? (
        <AddPetModal
          onClose={() => setShowAddModal(false)}
          onSubmit={handleAddPet}
          submitting={submitting}
        />
      ) : null}
    </section>
  );
}

export default MyPetsTab;

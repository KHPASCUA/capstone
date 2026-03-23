import React, { useEffect, useState } from "react";

const SPECIES_OPTIONS = [
  "Dog",
  "Cat",
  "Bird",
  "Rabbit",
  "Hamster",
  "Turtle",
  "Other",
];

const AGE_UNIT_OPTIONS = [
  { value: "newborn", label: "Newborn" },
  { value: "weeks", label: "Weeks" },
  { value: "months", label: "Months" },
  { value: "years", label: "Years" },
];

const SEX_OPTIONS = [
  { value: "unknown", label: "Unknown" },
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
];

const BREED_SUGGESTIONS = {
  Dog: [
    "Aspin",
    "Shih Tzu",
    "Labrador Retriever",
    "Golden Retriever",
    "Pomeranian",
    "Chihuahua",
    "Siberian Husky",
    "French Bulldog",
  ],
  Cat: [
    "Puspin",
    "Persian",
    "Siamese",
    "British Shorthair",
    "Maine Coon",
    "Ragdoll",
  ],
  Bird: ["Lovebird", "Cockatiel", "Parakeet", "African Grey"],
  Rabbit: ["Lionhead", "Holland Lop", "Netherland Dwarf"],
  Hamster: ["Syrian", "Dwarf", "Roborovski"],
  Turtle: ["Red-Eared Slider", "Box Turtle"],
};

function EditPetModal({ pet, onClose, onSubmit, onDelete, submitting = false }) {
  const [formData, setFormData] = useState({
    name: "",
    breed: "",
    species: "",
    age: "",
    ageUnit: "years",
    sex: "unknown",
    color: "",
    birthdate: "",
    notes: "",
    weight: "",
  });

  useEffect(() => {
    setFormData({
      name: pet?.name || "",
      breed: pet?.breed || "",
      species: pet?.species || "",
      age: pet?.age ?? "",
      ageUnit: pet?.age_unit || "years",
      sex: pet?.sex || "unknown",
      color: pet?.color || "",
      birthdate: pet?.birthdate || "",
      notes: pet?.notes || "",
      weight: pet?.weight || "",
    });
  }, [pet]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => {
      const updated = {
        ...prev,
        [name]: value,
      };

      if (name === "species") {
        updated.breed = "";
      }

      return updated;
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSubmit(formData);
  };

  const breedOptions = BREED_SUGGESTIONS[formData.species] || [];

  return (
    <div className="modal">
      <div className="modal-content modal-content-compact">
        <h4>Edit Pet Information: {pet?.name}</h4>
        <p className="modal-subtitle">
          Update your pet&apos;s profile details to keep records accurate and easy to review.
        </p>
        <form onSubmit={handleSubmit}>
          <div className="modal-form-section">
            <h5>Pet Identity</h5>

            <label>Pet Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <small className="field-hint">Keep this consistent with existing clinic and hotel records.</small>

            <label>Species</label>
            <select
              name="species"
              value={formData.species}
              onChange={handleChange}
              required
            >
              <option value="">Select species</option>
              {SPECIES_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>

            <label>Breed</label>
            <input
              type="text"
              name="breed"
              value={formData.breed}
              onChange={handleChange}
              placeholder={
                breedOptions.length
                  ? "Choose or type a breed"
                  : "Enter breed or leave blank"
              }
              list="edit-pet-breed-suggestions"
            />
            {breedOptions.length ? (
              <small className="field-hint">
                Suggestions: {breedOptions.slice(0, 4).join(", ")}
              </small>
            ) : null}
            <datalist id="edit-pet-breed-suggestions">
              {breedOptions.map((breed) => (
                <option key={breed} value={breed} />
              ))}
            </datalist>
          </div>

          <div className="modal-form-section">
            <h5>Health Details</h5>

            <div className="modal-form-grid">
              <div>
                <label>Age</label>
                <input
                  type="number"
                  min="0"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder={formData.ageUnit === "newborn" ? "Optional" : "Enter age"}
                  disabled={formData.ageUnit === "newborn"}
                />
                <small className="field-hint">
                  {formData.ageUnit === "newborn"
                    ? "Newborn pets do not require a numeric age."
                    : "Whole number only."}
                </small>
              </div>

              <div>
                <label>Age Unit</label>
                <select
                  name="ageUnit"
                  value={formData.ageUnit}
                  onChange={handleChange}
                >
                  {AGE_UNIT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label>Sex</label>
                <select
                  name="sex"
                  value={formData.sex}
                  onChange={handleChange}
                >
                  {SEX_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label>Weight</label>
                <input
                  type="text"
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  placeholder="Example: 12 kg"
                />
                <small className="field-hint">
                  Use kilograms if possible for more consistent clinic records.
                </small>
              </div>
            </div>

            <label>Color / Markings</label>
            <input
              type="text"
              name="color"
              value={formData.color}
              onChange={handleChange}
              placeholder="Example: Brown and white"
            />

            <label>Birthdate</label>
            <input
              type="date"
              name="birthdate"
              value={formData.birthdate}
              onChange={handleChange}
            />

            <label>Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Add distinguishing features, behavior notes, or special care reminders"
            />
          </div>

          <div className="modal-form-section compact-note">
            <h5>Current Record Summary</h5>
            <div className="pet-preview-card">
              <p><strong>Name:</strong> {formData.name || "Not yet entered"}</p>
              <p><strong>Species:</strong> {formData.species || "Not selected"}</p>
              <p><strong>Breed:</strong> {formData.breed || "Not specified"}</p>
              <p><strong>Sex / Color:</strong> {formData.sex || "unknown"} / {formData.color || "-"}</p>
              <p>
                <strong>Age / Weight:</strong>{" "}
                {formData.ageUnit === "newborn"
                  ? "Newborn"
                  : `${formData.age || "-"} ${formData.ageUnit}`} / {formData.weight || "-"}
              </p>
              <p><strong>Birthdate:</strong> {formData.birthdate || "Not specified"}</p>
            </div>
          </div>

          <div className="modal-actions">
            <button type="submit" className="save-btn" disabled={submitting}>
              {submitting ? "Saving..." : "Save Changes"}
            </button>
            <button type="button" className="delete-btn" onClick={() => onDelete(pet)} disabled={submitting}>Delete Pet</button>
            <button type="button" className="close-btn" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditPetModal;

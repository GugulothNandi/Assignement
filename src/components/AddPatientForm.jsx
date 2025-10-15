import React, { useState } from "react";

export default function AddPatientForm({ onAdd }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");

  function reset() {
    setName("");
    setAge("");
    setContact("");
    setEmail("");
    setNotes("");
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return alert("Please provide a name.");
    const newPatient = {
      id: Date.now(), // local id
      name: name.trim(),
      age: age ? Number(age) : 0,
      contact: contact.trim(),
      email: email.trim(),
      address: "N/A (local)",
      notes: notes.trim() || "No notes",
    };
    onAdd(newPatient);
    reset();
  };

  return (
    <form onSubmit={handleSubmit} className="card card-body mb-4">
      <h5 className="mb-3">Add New Patient</h5>
      <div className="row g-2">
        <div className="col-sm-6">
          <input
            className="form-control"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="col-sm-2">
          <input
            className="form-control"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>
        <div className="col-sm-4">
          <input
            className="form-control"
            placeholder="Contact"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
          />
        </div>
        <div className="col-12">
          <input
            className="form-control"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="col-12">
          <textarea
            className="form-control"
            placeholder="Notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>
        <div className="col-12 text-end">
          <button className="btn btn-success" type="submit">
            Add Patient
          </button>
        </div>
      </div>
    </form>
  );
}

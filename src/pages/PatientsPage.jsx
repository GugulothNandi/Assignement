import React from "react";
import { PatientsProvider, usePatients } from "../contexts/PatientsContext";
import SearchBar from "../components/SearchBar";
import PatientList from "../components/PatientList";
import PatientModal from "../components/PatientModal";
import AddPatientForm from "../components/AddPatientForm";

function PatientsInner() {
  const {
    filtered,
    loading,
    error,
    searchQuery,
    setSearch,
    selectedPatient,
    setSelected,
    addPatient,
  } = usePatients();

  const handleView = (patient) => setSelected(patient);
  const handleClose = () => setSelected(null);

  const handleAdd = (p) => addPatient(p);

  return (
    <div>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start mb-3">
        <h2 className="mb-3 mb-md-0">Patients</h2>
      </div>

      <AddPatientForm onAdd={handleAdd} />

      <SearchBar value={searchQuery} onChange={setSearch} />

      {loading && <div className="text-center py-4">Loading patients...</div>}
      {error && <div className="alert alert-danger">Error: {error}</div>}

      {!loading && !error && (
        <PatientList patients={filtered} onView={handleView} />
      )}

      <PatientModal
        show={!!selectedPatient}
        patient={selectedPatient}
        onClose={handleClose}
      />
    </div>
  );
}

export default function PatientsPage() {
  return (
    <PatientsProvider>
      <PatientsInner />
    </PatientsProvider>
  );
}

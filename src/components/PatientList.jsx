import React from "react";
import PatientCard from "./PatientCard";

export default function PatientList({ patients, onView }) {
  if (!patients || patients.length === 0) {
    return <div className="alert alert-info">No patients found.</div>;
  }

  return (
    <div className="row g-3">
      {patients.map((p) => (
        <div key={p.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
          <PatientCard patient={p} onView={onView} />
        </div>
      ))}
    </div>
  );
}

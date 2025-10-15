import React from "react";

export default function PatientCard({ patient, onView }) {
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{patient.name}</h5>
        <p className="card-text mb-1">
          <strong>Age:</strong> {patient.age}
        </p>
        <p className="card-text mb-2">
          <strong>Contact:</strong> {patient.contact}
        </p>
        <div className="mt-auto d-flex justify-content-between align-items-center">
          <button
            className="btn btn-sm btn-primary"
            onClick={() => onView(patient)}
          >
            View Details
          </button>
          <small className="text-muted">{patient.email}</small>
        </div>
      </div>
    </div>
  );
}

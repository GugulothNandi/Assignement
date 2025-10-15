import React from "react";

export default function PatientModal({ show, patient, onClose }) {
  if (!show || !patient) return null;

  return (
    <>
      <div className="modal show" tabIndex="-1" style={{ display: "block" }}>
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Patient Details</h5>
              <button
                type="button"
                className="btn-close"
                onClick={onClose}
              ></button>
            </div>
            <div className="modal-body">
              <h5>{patient.name}</h5>
              <p>
                <strong>Age:</strong> {patient.age}
              </p>
              <p>
                <strong>Contact:</strong> {patient.contact}
              </p>
              <p>
                <strong>Email:</strong> {patient.email}
              </p>
              <p>
                <strong>Address:</strong> {patient.address}
              </p>
              <p>
                <strong>Notes:</strong> {patient.notes}
              </p>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="custom-backdrop" onClick={onClose}></div>
    </>
  );
}

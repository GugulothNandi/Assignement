import React from "react";

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search by name",
}) {
  return (
    <div className="mb-3">
      <input
        type="text"
        className="form-control"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

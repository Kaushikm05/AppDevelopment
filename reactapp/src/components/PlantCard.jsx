// src/components/PlantCard.jsx

import React from "react";

const PlantCard = ({ plant, onEdit, onDelete }) => {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "16px",
        margin: "8px 0",
        backgroundColor: "#c7aa91ff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "10px",
      }}
    >
      <div>
        <h3 style={{ margin: "0 0 8px 0", color: "#333" }}>{plant.name}</h3>
        <p style={{ margin: "4px 0", fontSize: "14px", color: "#555" }}>
          Watering: <strong>{plant.wateringFrequency}</strong>
        </p>
        <p style={{ margin: "4px 0", fontSize: "14px", color: "#555" }}>
          Last Watered: <strong>{plant.lastWateredDate}</strong>
        </p>
      </div>

      <div style={{ display:"flex", gap: "8px" }}>
        <button
          onClick={() => onEdit(plant)}
          style={{
            padding: "6px 12px",
            fontSize: "12px",
            backgroundColor: "#18a63cff", // green for edit
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(plant.id)}
          style={{
            padding: "6px 12px",
            fontSize: "12px",
            backgroundColor: "#18a63cff", // green for delete
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default PlantCard;
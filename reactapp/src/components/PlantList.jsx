// src/components/PlantList.jsx

import React from "react";
import PlantCard from "./PlantCard";

const PlantList = ({ plants, onEdit, onDelete }) => {
  if (!plants || plants.length === 0) {
    return (
      <div style={{ padding: "20px", textAlign: "center", color: "#666" }}>
         No plants added yet. Add your first plant above!
      </div>
    );
  }

  return (
    <div style={{ marginTop: "20px" }}>
      <h2 style={{ marginBottom: "16px", color: "#333" }}>Your Plants</h2>
      {plants.map((plant) => (
        <PlantCard
          key={plant.id}
          plant={plant}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default PlantList;
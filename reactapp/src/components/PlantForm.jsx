import React, { useState, useEffect } from "react";

const PlantForm = ({ onSubmit, selectedPlant = null }) => {
  // Initialize form with selectedPlant if editing, else empty
  const [formData, setFormData] = useState({
    name: '',
    wateringFrequency: '',
    lastWateredDate: '',
  });

  // When selectedPlant changes (edit mode), prefill the form
  useEffect(() => {
    if (selectedPlant) {
      setFormData({
        name: selectedPlant.name || '',
        wateringFrequency: selectedPlant.wateringFrequency || '',
        lastWateredDate: selectedPlant.lastWateredDate || '',
      });
    } else {
      // Reset form for adding new plant
      setFormData({
        name: '',
        wateringFrequency: '',
        lastWateredDate: '',
      });
    }
  }, [selectedPlant]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!formData.name.trim() || !formData.wateringFrequency.trim() || !formData.lastWateredDate) {
      alert("All fields are required");
      return;
    }

    // Call parent handler (App or container) to handle API or state update
    onSubmit(formData);

    // Only reset form if we're NOT in edit mode
    if (!selectedPlant) {
      setFormData({
        name: '',
        wateringFrequency: '',
        lastWateredDate: '',
      });
    }
  };
   return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
        <input
          type="text"
          name="name"
          placeholder="Plant Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={{ padding: '8px', fontSize: '14px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <input
          type="text"
          name="wateringFrequency"
          placeholder="Watering Frequency"
          value={formData.wateringFrequency}
          onChange={handleChange}
          required
          style={{ padding: '8px', fontSize: '14px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <input
          type="date"
          name="lastWateredDate"
          value={formData.lastWateredDate}
          onChange={handleChange}
          required
          style={{ padding: '8px', fontSize: '14px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <button
          type="submit"
          style={{
            padding: '8px 16px',
            fontSize: '14px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          {selectedPlant ? "Update Plant" : "Add Plant"}
        </button>
      </div>
    </form>
  );
};

export default PlantForm;

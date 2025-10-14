// src/services/api.js

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Get plants from localStorage or return empty array
const getPlants = async () => {
  await delay(500); // Simulate network delay
  const plants = JSON.parse(localStorage.getItem('plants') || '[]');
  return { data: plants };
};

// Add a new plant
const addPlant = async (plantData) => {
  await delay(300);
  const plants = JSON.parse(localStorage.getItem('plants') || '[]');
  const newPlant = {
    ...plantData,
    id: Date.now(), // Simple unique ID
  };
  plants.push(newPlant);
  localStorage.setItem('plants', JSON.stringify(plants));
  return newPlant;
};

// Update a plant
const updatePlant = async (id, updatedPlant) => {
  await delay(300);
  let plants = JSON.parse(localStorage.getItem('plants') || '[]');
  plants = plants.map(p => (p.id === id ? { ...updatedPlant, id } : p));
  localStorage.setItem('plants', JSON.stringify(plants));
  return { ...updatedPlant, id };
};

// Delete a plant
const deletePlant = async (id) => {
  await delay(300);
  let plants = JSON.parse(localStorage.getItem('plants') || '[]');
  plants = plants.filter(p => p.id !== id);
  localStorage.setItem('plants', JSON.stringify(plants));
};

export {
  getPlants,
  addPlant,
  updatePlant,
  deletePlant
};
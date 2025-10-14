// src/App.jsx

import React, { useState, useEffect } from "react";
import PlantForm from "./components/PlantForm";
import PlantList from "./components/PlantList";
import SignupPage from "./components/SignupPage";
import LoginPage from "./components/LoginPage";
import * as api from "./services/api";
import "./App.css";

function App() {
  const [plants, setPlants] = useState([]);
  const [selectedPlant, setSelectedPlant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState('signup');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Fetch plants on mount only when logged in
  useEffect(() => {
    if (!isLoggedIn) return;
    
    const fetchPlants = async () => {
      try {
        setLoading(true);
        const response = await api.getPlants();
        setPlants(response.data || []);
        setError(null);
      } catch (err) {
        console.error("Failed to fetch plants:", err);
        setError("Unable to load plants. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchPlants();
  }, [isLoggedIn]);

  // Handle adding or updating a plant
  const handleAddOrUpdatePlant = async (plantData) => {
    try {
      if (selectedPlant) {
        // Update existing plant
        const updatedPlant = { ...plantData, id: selectedPlant.id };
        await api.updatePlant(selectedPlant.id, updatedPlant);
        setPlants(
          plants.map((p) => (p.id === selectedPlant.id ? updatedPlant : p))
        );
      } else {
        // Add new plant → CALL API DIRECTLY
        const newPlant = await api.addPlant(plantData);
        setPlants([...plants, newPlant]);
      }

      // Reset form after submit
      setSelectedPlant(null);
    } catch (err) {
      alert("Failed to save plant. Please try again.");
      console.error(err);
    }
  };

// Handle deleting a plant
  const handleDeletePlant = async (id) => {
    if (!window.confirm("Are you sure you want to delete this plant?")) return;

    try {
      await api.deletePlant(id);
      setPlants(plants.filter((p) => p.id !== id));
    } catch (err) {
      alert("Failed to delete plant.");
      console.error(err);
    }
  };

  // Handle edit click
  const handleEditPlant = (plant) => {
    setSelectedPlant(plant);
  };

  if (!isLoggedIn) {
    if (currentPage === 'signup') {
      return (
        <SignupPage onSwitchToLogin={() => setCurrentPage('login')} />
      );
    } else {
      return (
        <LoginPage 
          onSwitchToSignup={() => setCurrentPage('signup')}
          onLogin={() => setIsLoggedIn(true)}
        />
      );
    }
  }

  if (loading) {
    return (
      <div className="App" style={{ padding: "20px", textAlign: "center" }}>
        <h1>Plant Care Scheduler</h1>
        <p>Loading your plants... 🌱</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="App" style={{ padding: "20px", textAlign: "center" }}>
        <h1>Plant Care Scheduler</h1>
        <p style={{ color: "red" }}>[Error - You need to specify the message]</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  return (
    <div className="App" style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Plant Care Scheduler</h1>
        <button 
          onClick={() => setIsLoggedIn(false)}
          style={{
            padding: '8px 16px',
            backgroundColor: '#f44336',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Logout
        </button>
      </header>

      <PlantForm
        onSubmit={handleAddOrUpdatePlant}
        selectedPlant={selectedPlant}
      />

      <PlantList
        plants={plants}
        onEdit={handleEditPlant}
        onDelete={handleDeletePlant}
      />
    </div>
  );
}

export default App;
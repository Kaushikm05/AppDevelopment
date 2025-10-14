package com.examly.springapp.model;

import jakarta.persistence.*;

@Entity
public class Plant {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String plantName;
    private int wateringFrequency;
    private int sunlightHours;
    private int fertilizingFrequency;


    public Plant() {
    }

    public Plant(String plantName, int wateringFrequency, int sunlightHours, int fertilizingFrequency) {
        this.plantName = plantName;
        this.wateringFrequency = wateringFrequency;
        this.sunlightHours = sunlightHours;
        this.fertilizingFrequency = fertilizingFrequency;
    }

    public Long getId() { 
        return id; 
    }
    public void setId(Long id) { 
        this.id = id; 
    }
    public String getPlantName() { 
        return plantName; 
    }
    public void setPlantName(String plantName) { 
        this.plantName = plantName; 
    }
    public int getWateringFrequency() { 
        return wateringFrequency; 
    }
    public void setWateringFrequency(int wateringFrequency) { 
        this.wateringFrequency = wateringFrequency; 
    }
    public int getSunlightHours() { 
        return sunlightHours; 
    }
    public void setSunlightHours(int sunlightHours) { 
        this.sunlightHours = sunlightHours; 
    }
    public int getFertilizingFrequency() { 
        return fertilizingFrequency; 
    }
    public void setFertilizingFrequency(int fertilizingFrequency) { 
        this.fertilizingFrequency = fertilizingFrequency; 
    }
}

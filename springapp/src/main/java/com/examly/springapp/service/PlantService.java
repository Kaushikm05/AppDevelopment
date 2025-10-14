package com.examly.springapp.service;

import com.examly.springapp.model.Plant;
import com.examly.springapp.repository.PlantRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class PlantService {

    @Autowired
    private PlantRepository plantRepository;

    public List<Plant> getAllPlants() {
        return plantRepository.findAll();
    }

    public Optional<Plant> getPlantById(Long id) {
        return plantRepository.findById(id);
    }

    public Plant addPlant(Plant plant) {
        return plantRepository.save(plant);
    }

    public void deletePlant(Long id) {
        plantRepository.deleteById(id);
    }

    public List<Plant> generateCarePlan(String method) {
        List<Plant> plants = getAllPlants();
        if (plants.isEmpty()) {
            return plants;
        }
        if (method == null) {
            return plants;
        }
        switch (method) {
            case "water":
                plants.sort(Comparator.comparingInt(Plant::getWateringFrequency));
                break;
            case "sunlight":
                plants.sort(Comparator.comparingInt(Plant::getSunlightHours).reversed());
                break;
            default:
                // Return unsorted list for invalid method
                break;
        }
        return plants;
    }
}
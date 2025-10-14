package com.examly.springapp.controller;

import com.examly.springapp.model.Plant;
import com.examly.springapp.service.PlantService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/plants")
@CrossOrigin(origins = "*")
public class PlantController {

    @Autowired
    private PlantService plantService;

    @GetMapping
    public ResponseEntity<List<Plant>> getAllPlants() {
        List<Plant> plants = plantService.getAllPlants();
        return ResponseEntity.ok(plants);
    }

    @PostMapping
    public ResponseEntity<?> addPlant(@RequestBody(required = false) Plant plant) {
        if (plant == null) {
            return ResponseEntity.badRequest().build();
        }
        Plant savedPlant = plantService.addPlant(plant);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedPlant);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePlant(@PathVariable Long id) {
        Optional<Plant> found = plantService.getPlantById(id);
        if (found.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        plantService.deletePlant(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/plan")
    public ResponseEntity<List<Plant>> getCarePlan(@RequestParam(required = false) String method) {
        List<Plant> carePlan = plantService.generateCarePlan(method);
        return ResponseEntity.ok(carePlan);
    }
}
package com.wardapp.controllers;

import com.wardapp.models.Auto;
import com.wardapp.repositories.AutoRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/autos")
@CrossOrigin(origins = "*")
public class AutoController {

    private final AutoRepository autoRepository;

    public AutoController(AutoRepository autoRepository) {
        this.autoRepository = autoRepository;
    }

    @GetMapping
    public ResponseEntity<List<Auto>> getAllAutos() {
        return ResponseEntity.ok(autoRepository.findAll());
    }

    @PostMapping
    public ResponseEntity<Auto> createAuto(@RequestBody Auto auto) {
        Auto saved = autoRepository.save(auto);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Auto> updateAuto(@PathVariable Long id, @RequestBody Auto partial) {
        Optional<Auto> existing = autoRepository.findById(id);
        if (!existing.isPresent()) return ResponseEntity.notFound().build();
        Auto a = existing.get();
        if (partial.getDriverName() != null) a.setDriverName(partial.getDriverName());
        if (partial.getAutoName() != null) a.setAutoName(partial.getAutoName());
        if (partial.getContactNumber() != null) a.setContactNumber(partial.getContactNumber());
        if (partial.getRegNumber() != null) a.setRegNumber(partial.getRegNumber());
        if (partial.getStatus() != null) a.setStatus(partial.getStatus());
        if (partial.getLocation() != null) a.setLocation(partial.getLocation());
        Auto saved = autoRepository.save(a);
        return ResponseEntity.ok(saved);
    }

    @PostMapping("/{id}/unbook")
    public ResponseEntity<Auto> unbookAuto(@PathVariable Long id) {
        Optional<Auto> existing = autoRepository.findById(id);
        if (!existing.isPresent()) return ResponseEntity.notFound().build();
        Auto a = existing.get();
        a.setStatus("Available");
        a.setLocation("");
        Auto saved = autoRepository.save(a);
        return ResponseEntity.ok(saved);
    }
}

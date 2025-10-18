package com.wardapp.controllers;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wardapp.models.SurveySubmission;
import com.wardapp.repositories.SurveySubmissionRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/surveys")
@CrossOrigin(origins = "*")
public class SurveyController {

    private final SurveySubmissionRepository submissionRepository;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public SurveyController(SurveySubmissionRepository submissionRepository) {
        this.submissionRepository = submissionRepository;
    }

    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> getSurveys() {
        // Return built-in surveys so frontend can render them
        List<Map<String, Object>> builtIn = List.of(
                Map.of("id", 1, "title", "Household Census 2025", "description", "Collects basic demographic and housing information for government planning."),
                Map.of("id", 2, "title", "Education Status Survey", "description", "Gathers data on the educational status of all family members."),
                Map.of("id", 3, "title", "Health & Vaccination Survey", "description", "Records health and vaccination details for all residents.")
        );
        return ResponseEntity.ok(builtIn);
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> createSurvey(@RequestBody Map<String, Object> payload) {
        // For now, surveys are static. Accept the create call and echo back.
        payload.put("id", System.currentTimeMillis());
        return ResponseEntity.ok(payload);
    }

    @PostMapping("/submit")
    public ResponseEntity<Map<String, Object>> submitSurvey(@RequestBody Map<String, Object> payload) {
        try {
            SurveySubmission s = new SurveySubmission();
            if (payload.containsKey("surveyId")) s.setSurveyId(((Number) payload.get("surveyId")).longValue());
            String answersJson = objectMapper.writeValueAsString(payload.get("answers"));
            s.setAnswersJson(answersJson);
            s.setSubmittedAt(Instant.now());
            submissionRepository.save(s);
            return ResponseEntity.ok(Map.of("success", true));
        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of("success", false, "error", e.getMessage()));
        }
    }
}

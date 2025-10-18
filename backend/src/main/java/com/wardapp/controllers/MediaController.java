package com.wardapp.controllers;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import javax.annotation.PostConstruct;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/media")
@CrossOrigin(origins = "*")
public class MediaController {

    private final Path uploadDir = Paths.get("uploads");

    @PostConstruct
    public void init() throws IOException {
        if (!Files.exists(uploadDir)) {
            Files.createDirectories(uploadDir);
        }
    }

    @PostMapping("/upload")
    public ResponseEntity<Map<String, Object>> uploadFile(
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "title", required = false) String title,
            @RequestParam(value = "folder", required = false) String folder,
            @RequestParam(value = "type", required = false) String type
    ) {
        Map<String, Object> resp = new HashMap<>();
        try {
            if (file == null || file.isEmpty()) {
                resp.put("success", false);
                resp.put("error", "No file provided");
                return ResponseEntity.badRequest().body(resp);
            }

            String original = file.getOriginalFilename();
            String clean = original == null ? Long.toString(System.currentTimeMillis()) : Paths.get(original).getFileName().toString();
            String filename = System.currentTimeMillis() + "_" + clean.replaceAll("[^a-zA-Z0-9._-]", "_");
            Path target = uploadDir.resolve(filename);
            Files.copy(file.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);

            String url = "/uploads/" + filename; // served by resource handler

            resp.put("success", true);
            resp.put("url", url);
            resp.put("filename", filename);
            resp.put("title", title);
            resp.put("folder", folder);
            resp.put("type", type);

            return ResponseEntity.ok(resp);
        } catch (IOException e) {
            resp.put("success", false);
            resp.put("error", e.getMessage());
            return ResponseEntity.status(500).body(resp);
        }
    }
}

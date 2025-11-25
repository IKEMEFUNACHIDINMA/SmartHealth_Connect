package com.smarthealth.controller;

import com.smarthealth.dto.AIChatRequest;
import com.smarthealth.dto.AIChatResponse;
import com.smarthealth.service.AuthService;
import com.smarthealth.service.GeminiAIService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = "http://localhost:3000")
public class AIController {

    @Autowired
    private GeminiAIService geminiAIService;

    @Autowired
    private AuthService authService;

    @PostMapping("/chat")
    public ResponseEntity<AIChatResponse> chatWithAI(
            @RequestBody AIChatRequest request,
            @RequestHeader("Authorization") String token) {
        if (!authService.validateToken(token.replace("Bearer ", ""))) {
            return ResponseEntity.status(401).build();
        }
        AIChatResponse response = geminiAIService.chatWithAI(request);
        return ResponseEntity.ok(response);
    }
}


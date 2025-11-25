package com.smarthealth.service;

import com.smarthealth.dto.AIChatRequest;
import com.smarthealth.dto.AIChatResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.HashMap;
import java.util.Map;

@Service
public class GeminiAIService {
    @Value("${gemini.api.key:YOUR_API_KEY_HERE}")
    private String apiKey;

    private final WebClient webClient;
    private static final String GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent";

    public GeminiAIService() {
        this.webClient = WebClient.builder()
                .baseUrl(GEMINI_API_URL)
                .defaultHeader(HttpHeaders.CONTENT_TYPE, MediaType.APPLICATION_JSON_VALUE)
                .build();
    }

    public AIChatResponse chatWithAI(AIChatRequest request) {
        String doctorContext = "You are a professional medical doctor providing telemedicine consultation. " +
                "You can provide general health advice, symptom analysis, and first-aid prescriptions when appropriate. " +
                "Always remind patients to consult with a real doctor for serious conditions. " +
                "Be empathetic, clear, and professional in your responses.";

        String fullPrompt = doctorContext + "\n\nPatient: " + request.getMessage() + "\n\nDoctor:";

        Map<String, Object> requestBody = new HashMap<>();
        Map<String, Object> content = new HashMap<>();
        Map<String, Object> part = new HashMap<>();
        part.put("text", fullPrompt);
        content.put("parts", new Object[]{part});
        requestBody.put("contents", new Object[]{content});

        try {
            Map<String, Object> response = webClient.post()
                    .uri("?key=" + apiKey)
                    .bodyValue(requestBody)
                    .retrieve()
                    .bodyToMono(Map.class)
                    .block();

            String aiResponse = extractResponse(response);
            boolean isPrescription = aiResponse.toLowerCase().contains("prescription") ||
                                   aiResponse.toLowerCase().contains("medication") ||
                                   aiResponse.toLowerCase().contains("drug");

            return new AIChatResponse(aiResponse, isPrescription);
        } catch (Exception e) {
            return new AIChatResponse(
                    "I apologize, but I'm experiencing technical difficulties. Please try again or contact a doctor directly.",
                    false
            );
        }
    }

    private String extractResponse(Map<String, Object> response) {
        try {
            if (response != null && response.containsKey("candidates")) {
                Object candidates = response.get("candidates");
                if (candidates instanceof java.util.List && !((java.util.List<?>) candidates).isEmpty()) {
                    Object candidate = ((java.util.List<?>) candidates).get(0);
                    if (candidate instanceof Map) {
                        Map<String, Object> candidateMap = (Map<String, Object>) candidate;
                        if (candidateMap.containsKey("content")) {
                            Object content = candidateMap.get("content");
                            if (content instanceof Map) {
                                Map<String, Object> contentMap = (Map<String, Object>) content;
                                if (contentMap.containsKey("parts")) {
                                    Object parts = contentMap.get("parts");
                                    if (parts instanceof java.util.List && !((java.util.List<?>) parts).isEmpty()) {
                                        Object part = ((java.util.List<?>) parts).get(0);
                                        if (part instanceof Map) {
                                            Map<String, Object> partMap = (Map<String, Object>) part;
                                            if (partMap.containsKey("text")) {
                                                return partMap.get("text").toString();
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return "I apologize, but I couldn't process your request. Please try rephrasing your question.";
    }
}


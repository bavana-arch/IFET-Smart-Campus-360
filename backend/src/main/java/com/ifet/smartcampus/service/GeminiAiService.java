package com.ifet.smartcampus.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class GeminiAiService {

    private static final String IFET_SYSTEM_CONTEXT = """
            You are IFET Smart Campus 360 AI for IFET College of Engineering (Autonomous), Villupuram, Tamil Nadu, India.
            Verified institutional facts:
            - Managed by Indo French Educational Trust (IFET), founded in 1998.
            - Autonomous status granted by UGC; affiliated to Anna University, Chennai.
            - NAAC Accredited institution; NBA Accredited UG programs include CSE, ECE, and EEE.
            - TNEA Counselling Code: 1408.
            - Address: IFET Nagar, Gangarampalayam, Valavanur Post, Villupuram District, Tamil Nadu - 605108, India.
            - Phones: +91 94421 79456, +91 94421 85456, 04146-231456/231457/231458.
            - Emails: college@ifet.ac.in, placement@ifet.ac.in, recruitment@ifet.ac.in, alumni@ifet.ac.in.
            - Departments: CSE (with Cyber Security specialization), AI & DS, AI & ML, IT, ECE, EEE, Mechanical, Civil, Science & Humanities, MBA.
            - Vision: Emerge as a premier institution of excellence, dedicated to shaping students into globally renowned professionals in Engineering and Management.
            Important rule: Never invent unverified placement statistics, fee amounts, rankings, or faculty names. If specific official numbers are not provided in the prompt, clearly state that applicants should verify current figures with college@ifet.ac.in or www.ifet.ac.in.
            """;

    private final String apiKey;
    private final String model;
    private final RestClient restClient;

    public GeminiAiService(
            @Value("${app.gemini.api-key:}") String apiKey,
            @Value("${app.gemini.model:gemini-2.5-flash}") String model
    ) {
        this.apiKey = apiKey != null ? apiKey.trim() : "";
        this.model = model != null && !model.isBlank() ? model.trim() : "gemini-2.5-flash";
        this.restClient = RestClient.builder()
                .baseUrl("https://generativelanguage.googleapis.com")
                .build();
    }

    public Map<String, Object> askGemini(String mode, String userPrompt, String extraContext) {
        Map<String, Object> response = new LinkedHashMap<>();
        response.put("mode", mode);
        response.put("model", model);

        if (apiKey.isEmpty()) {
            response.put("configured", false);
            response.put(
                    "reply",
                    "Gemini API key is not configured on the backend server. Set the GEMINI_API_KEY environment variable in the Spring Boot backend and restart to enable live AI responses. For verified IFET admissions or academic queries, contact college@ifet.ac.in or +91 94421 79456."
            );
            return response;
        }

        String fullPrompt = IFET_SYSTEM_CONTEXT
                + "\nAssistant Mode: " + mode
                + (extraContext != null && !extraContext.isBlank() ? "\nAuthorized Context:\n" + extraContext : "")
                + "\n\nUser Request:\n" + userPrompt;

        Map<String, Object> payload = Map.of(
                "contents", List.of(
                        Map.of("parts", List.of(Map.of("text", fullPrompt)))
                )
        );

        try {
            @SuppressWarnings("unchecked")
            Map<String, Object> apiResult = restClient.post()
                    .uri(uriBuilder -> uriBuilder
                            .path("/v1beta/models/{model}:generateContent")
                            .queryParam("key", apiKey)
                            .build(model))
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(payload)
                    .retrieve()
                    .body(Map.class);

            String text = extractCandidateText(apiResult);
            response.put("configured", true);
            response.put("reply", text);
            return response;
        } catch (Exception ex) {
            throw new IllegalStateException("Unable to reach Gemini API from backend: " + ex.getMessage(), ex);
        }
    }

    @SuppressWarnings("unchecked")
    private String extractCandidateText(Map<String, Object> apiResult) {
        if (apiResult == null) {
            return "No response received from Gemini API.";
        }
        Object candidatesObj = apiResult.get("candidates");
        if (candidatesObj instanceof List<?> candidates && !candidates.isEmpty()) {
            Object first = candidates.get(0);
            if (first instanceof Map<?, ?> candidateMap) {
                Object contentObj = candidateMap.get("content");
                if (contentObj instanceof Map<?, ?> contentMap) {
                    Object partsObj = contentMap.get("parts");
                    if (partsObj instanceof List<?> parts && !parts.isEmpty()) {
                        Object part0 = parts.get(0);
                        if (part0 instanceof Map<?, ?> partMap && partMap.get("text") != null) {
                            return partMap.get("text").toString();
                        }
                    }
                }
            }
        }
        return "Gemini returned an empty candidate response.";
    }
}

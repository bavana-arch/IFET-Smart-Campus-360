package com.ifet.smartcampus.controller;

import com.ifet.smartcampus.model.User;
import com.ifet.smartcampus.repository.UserRepository;
import com.ifet.smartcampus.service.AuthService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.LinkedHashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final UserRepository userRepository;

    public AuthController(AuthService authService, UserRepository userRepository) {
        this.authService = authService;
        this.userRepository = userRepository;
    }

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, String> body) {
        String email = body.getOrDefault("email", "").trim();
        String password = body.getOrDefault("password", "");
        String expectedRole = body.get("role");
        if (email.isEmpty() || password.isEmpty()) {
            throw new IllegalArgumentException("Email and password are required.");
        }
        return authService.login(email, password, expectedRole);
    }

    @GetMapping("/me")
    public Map<String, Object> me(Authentication authentication) {
        if (authentication == null) {
            throw new IllegalArgumentException("Not authenticated.");
        }
        User user = userRepository.findByEmailIgnoreCase(authentication.getName())
                .orElseThrow(() -> new IllegalArgumentException("User not found."));
        Map<String, Object> profile = new LinkedHashMap<>();
        profile.put("id", user.getId());
        profile.put("email", user.getEmail());
        profile.put("fullName", user.getFullName());
        profile.put("role", user.getRole().name());
        profile.put("phone", user.getPhone());
        profile.put("department", user.getDepartment() != null ? user.getDepartment().getCode() : null);
        return profile;
    }
}

package com.ifet.smartcampus.service;

import com.ifet.smartcampus.config.JwtUtil;
import com.ifet.smartcampus.model.User;
import com.ifet.smartcampus.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.LinkedHashMap;
import java.util.Map;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    public Map<String, Object> login(String email, String rawPassword, String expectedRole) {
        User user = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new IllegalArgumentException("Invalid email or password."));

        if (!user.isActive()) {
            throw new IllegalArgumentException("Account is currently inactive. Contact campus administrator.");
        }

        if (!passwordEncoder.matches(rawPassword, user.getPasswordHash())) {
            throw new IllegalArgumentException("Invalid email or password.");
        }

        if (expectedRole != null && !expectedRole.isBlank()
                && !user.getRole().name().equalsIgnoreCase(expectedRole.trim())) {
            throw new IllegalArgumentException("This account belongs to the " + user.getRole().name() + " portal.");
        }

        String token = jwtUtil.generateToken(user.getEmail(), user.getRole().name(), user.getId());

        Map<String, Object> userSummary = new LinkedHashMap<>();
        userSummary.put("id", user.getId());
        userSummary.put("email", user.getEmail());
        userSummary.put("fullName", user.getFullName());
        userSummary.put("role", user.getRole().name());
        userSummary.put("department", user.getDepartment() != null ? user.getDepartment().getCode() : null);

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("token", token);
        result.put("user", userSummary);
        return result;
    }
}

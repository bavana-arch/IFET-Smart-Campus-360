package com.ifet.smartcampus.controller;

import com.ifet.smartcampus.model.InternalMark;
import com.ifet.smartcampus.model.Role;
import com.ifet.smartcampus.model.StudentProfile;
import com.ifet.smartcampus.model.User;
import com.ifet.smartcampus.repository.InternalMarkRepository;
import com.ifet.smartcampus.repository.StudentProfileRepository;
import com.ifet.smartcampus.repository.UserRepository;
import com.ifet.smartcampus.service.GeminiAiService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/ai")
public class AiController {

    private final GeminiAiService geminiAiService;
    private final UserRepository userRepository;
    private final StudentProfileRepository studentRepo;
    private final InternalMarkRepository markRepo;

    public AiController(
            GeminiAiService geminiAiService,
            UserRepository userRepository,
            StudentProfileRepository studentRepo,
            InternalMarkRepository markRepo
    ) {
        this.geminiAiService = geminiAiService;
        this.userRepository = userRepository;
        this.studentRepo = studentRepo;
        this.markRepo = markRepo;
    }

    @PostMapping("/college-assistant")
    public Map<String, Object> collegeAssistant(@RequestBody Map<String, String> body) {
        String question = body.getOrDefault("prompt", "").trim();
        if (question.isEmpty()) {
            throw new IllegalArgumentException("Prompt is required.");
        }
        return geminiAiService.askGemini("IFET AI College Assistant", question, null);
    }

    @PostMapping("/study-assistant")
    public Map<String, Object> studyAssistant(@RequestBody Map<String, String> body) {
        String topic = body.getOrDefault("prompt", "").trim();
        String subject = body.getOrDefault("subject", "Engineering");
        if (topic.isEmpty()) {
            throw new IllegalArgumentException("Study question or topic is required.");
        }
        return geminiAiService.askGemini(
                "AI Study Assistant",
                topic,
                "Subject Focus: " + subject + ". Explain clearly with examples and exam-ready points."
        );
    }

    @PostMapping("/career-guidance")
    public Map<String, Object> careerGuidance(@RequestBody Map<String, String> body) {
        String interests = body.getOrDefault("interests", "").trim();
        String skills = body.getOrDefault("skills", "").trim();
        String department = body.getOrDefault("department", "Engineering").trim();
        if (interests.isEmpty() && skills.isEmpty()) {
            throw new IllegalArgumentException("Please provide your interests or skills.");
        }
        String prompt = String.format(
                "Student Department: %s%nInterests: %s%nCurrent Skills: %s%nRecommend tailored career paths, skills roadmap, project ideas, and placement preparation plan.",
                department, interests, skills
        );
        return geminiAiService.askGemini("AI Career Guidance", prompt, null);
    }

    @PostMapping("/smart-faq")
    public Map<String, Object> smartFaq(@RequestBody Map<String, String> body) {
        String question = body.getOrDefault("prompt", "").trim();
        if (question.isEmpty()) {
            throw new IllegalArgumentException("Question is required.");
        }
        return geminiAiService.askGemini(
                "Smart FAQ",
                question,
                "Provide a concise, accurate FAQ answer grounded strictly in verified IFET College of Engineering facts."
        );
    }

    @PostMapping("/academic-insights")
    public Map<String, Object> academicInsights(
            Authentication authentication,
            @RequestBody(required = false) Map<String, String> body
    ) {
        if (authentication == null) {
            throw new IllegalArgumentException("Authentication is required for AI Academic Insights.");
        }
        User user = userRepository.findByEmailIgnoreCase(authentication.getName())
                .orElseThrow(() -> new IllegalArgumentException("Authenticated user not found."));

        String focusPrompt = body != null ? body.getOrDefault("prompt", "Analyze my academic performance and suggest improvements.") : "Analyze my academic performance and suggest improvements.";
        String context;

        if (user.getRole() == Role.STUDENT) {
            StudentProfile student = studentRepo.findByUserEmailIgnoreCase(user.getEmail())
                    .orElseThrow(() -> new IllegalArgumentException("Student profile not found."));
            List<InternalMark> marks = markRepo.findByStudentId(student.getId());
            String marksSummary = marks.stream()
                    .map(m -> String.format("%s (%s): CIA1=%.1f, CIA2=%.1f, Model=%.1f, Assignment=%.1f",
                            m.getCourse().getCourseCode(), m.getCourse().getCourseTitle(),
                            m.getCia1(), m.getCia2(), m.getModelExam(), m.getAssignmentScore()))
                    .collect(Collectors.joining("; "));
            context = String.format(
                    "Authorized Student Data -> Name: %s, RegNo: %s, Dept: %s, Sem: %d, CGPA: %s, Attendance: %s%%. Internal Marks: %s",
                    user.getFullName(), student.getRegisterNumber(),
                    user.getDepartment() != null ? user.getDepartment().getCode() : "N/A",
                    student.getSemester(), student.getCgpa(), student.getAttendancePercentage(), marksSummary
            );
        } else {
            long totalStudents = studentRepo.count();
            context = String.format(
                    "Authorized %s Data -> User: %s, Total Enrolled Students in System: %d. Provide cohort-level academic mentoring recommendations.",
                    user.getRole().name(), user.getFullName(), totalStudents
            );
        }

        return geminiAiService.askGemini("AI Academic Insights", focusPrompt, context);
    }
}

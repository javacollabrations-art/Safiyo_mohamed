package online_exam_platform.controller;

import online_exam_platform.dto.request.ExamSessionRequest;
import online_exam_platform.dto.response.ExamSessionResponse;
import online_exam_platform.service.ExamSessionService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/exam-sessions")
@CrossOrigin("*")
public class ExamSessionController {

    private final ExamSessionService examSessionService;

    public ExamSessionController(ExamSessionService examSessionService) {

        this.examSessionService = examSessionService;

    }

    // ===========================
    // Start Exam
    // ===========================

    @PostMapping
    public ExamSessionResponse startExam(
            @RequestBody ExamSessionRequest request) {

        return examSessionService.startExam(request);

    }

    // ===========================
    // Submit Exam
    // ===========================

    @PutMapping("/{id}/submit")
    public ExamSessionResponse submitExam(
            @PathVariable Long id) {

        return examSessionService.submitExam(id);

    }

    // ===========================
    // Get All
    // ===========================

    @GetMapping
    public List<ExamSessionResponse> getAllSessions() {

        return examSessionService.getAllSessions();

    }

    // ===========================
    // Get By ID
    // ===========================

    @GetMapping("/{id}")
    public ExamSessionResponse getSessionById(
            @PathVariable Long id) {

        return examSessionService.getSessionById(id);

    }

    // ===========================
    // Student Sessions
    // ===========================

    @GetMapping("/student/{studentId}")
    public List<ExamSessionResponse> getStudentSessions(
            @PathVariable Long studentId) {

        return examSessionService.getStudentSessions(studentId);

    }

    // ===========================
    // Exam Sessions
    // ===========================

    @GetMapping("/exam/{examId}")
    public List<ExamSessionResponse> getExamSessions(
            @PathVariable Long examId) {

        return examSessionService.getExamSessions(examId);

    }

    // ===========================
    // Delete
    // ===========================

    @DeleteMapping("/{id}")
    public void deleteSession(
            @PathVariable Long id) {

        examSessionService.deleteSession(id);

    }

}
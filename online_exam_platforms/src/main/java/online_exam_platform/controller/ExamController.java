package online_exam_platform.controller;

import online_exam_platform.dto.request.ExamRequest;
import online_exam_platform.dto.response.ExamResponse;
import online_exam_platform.enums.ExamStatus;
import online_exam_platform.service.ExamService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/exams")
@CrossOrigin("*")
public class ExamController {

    private final ExamService examService;

    public ExamController(ExamService examService) {

        this.examService = examService;

    }

    // ===========================
    // Create
    // ===========================

    @PostMapping
    public ExamResponse createExam(
            @RequestBody ExamRequest dto) {

        return examService.createExam(dto);

    }

    // ===========================
    // Get All
    // ===========================

    @GetMapping
    public List<ExamResponse> getAllExams() {

        return examService.getAllExams();

    }

    // ===========================
    // Get By ID
    // ===========================

    @GetMapping("/{id}")
    public ExamResponse getExamById(
            @PathVariable Long id) {

        return examService.getExamById(id);

    }

    // ===========================
    // Update
    // ===========================

    @PutMapping("/{id}")
    public ExamResponse updateExam(
            @PathVariable Long id,
            @RequestBody ExamRequest dto) {

        return examService.updateExam(id, dto);

    }

    // ===========================
    // Delete
    // ===========================

    @DeleteMapping("/{id}")
    public void deleteExam(
            @PathVariable Long id) {

        examService.deleteExam(id);

    }

    // ===========================
    // Search By Status
    // ===========================

    @GetMapping("/status/{status}")
    public List<ExamResponse> getByStatus(
            @PathVariable ExamStatus status) {

        return examService.getByStatus(status);

    }

    // ===========================
    // Active Exams
    // ===========================

    @GetMapping("/active")
    public List<ExamResponse> getActiveExams() {

        return examService.getActiveExams();

    }

}
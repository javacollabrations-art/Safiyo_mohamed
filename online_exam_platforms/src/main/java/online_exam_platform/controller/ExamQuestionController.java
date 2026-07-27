package online_exam_platform.controller;

import online_exam_platform.dto.request.ExamQuestionRequest;
import online_exam_platform.dto.response.ExamQuestionResponse;
import online_exam_platform.service.ExamQuestionService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/exam-questions")
@CrossOrigin("*")
public class ExamQuestionController {

    private final ExamQuestionService examQuestionService;

    public ExamQuestionController(
            ExamQuestionService examQuestionService) {

        this.examQuestionService = examQuestionService;
    }

    // ============================
    // Create
    // ============================

    @PostMapping
    public ExamQuestionResponse createExamQuestion(
            @RequestBody ExamQuestionRequest dto) {

        return examQuestionService.createExamQuestion(dto);

    }

    // ============================
    // Get All
    // ============================

    @GetMapping
    public List<ExamQuestionResponse> getAllExamQuestions() {

        return examQuestionService.getAllExamQuestions();

    }

    // ============================
    // Get By ID
    // ============================

    @GetMapping("/{id}")
    public ExamQuestionResponse getExamQuestionById(
            @PathVariable Long id) {

        return examQuestionService.getExamQuestionById(id);

    }

    // ============================
    // Get Questions Of One Exam
    // ============================

    @GetMapping("/exam/{examId}")
    public List<ExamQuestionResponse> getQuestionsByExam(
            @PathVariable Long examId) {

        return examQuestionService.getQuestionsByExam(examId);

    }

    // ============================
    // Update
    // ============================

    @PutMapping("/{id}")
    public ExamQuestionResponse updateExamQuestion(
            @PathVariable Long id,
            @RequestBody ExamQuestionRequest dto) {

        return examQuestionService.updateExamQuestion(id, dto);

    }

    // ============================
    // Delete
    // ============================

    @DeleteMapping("/{id}")
    public void deleteExamQuestion(
            @PathVariable Long id) {

        examQuestionService.deleteExamQuestion(id);

    }

}
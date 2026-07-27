package online_exam_platform.service;

import online_exam_platform.dto.request.ExamQuestionRequest;
import online_exam_platform.dto.response.ExamQuestionResponse;
import online_exam_platform.entity.Exam;
import online_exam_platform.entity.ExamQuestion;
import online_exam_platform.entity.Question;
import online_exam_platform.mapper.ExamQuestionMapper;
import online_exam_platform.repository.ExamQuestionRepository;
import online_exam_platform.repository.ExamRepository;
import online_exam_platform.repository.QuestionRepository;
import org.springframework.stereotype.Service;

import online_exam_platform.enums.ExamType;
import online_exam_platform.exception.BadRequestException;

import java.util.List;

@Service
public class ExamQuestionService {

    private final ExamQuestionRepository examQuestionRepository;
    private final ExamRepository examRepository;
    private final QuestionRepository questionRepository;
    private final ExamQuestionMapper examQuestionMapper;

    public ExamQuestionService(
            ExamQuestionRepository examQuestionRepository,
            ExamRepository examRepository,
            QuestionRepository questionRepository,
            ExamQuestionMapper examQuestionMapper) {

        this.examQuestionRepository = examQuestionRepository;
        this.examRepository = examRepository;
        this.questionRepository = questionRepository;
        this.examQuestionMapper = examQuestionMapper;
    }

    // ============================
    // Create
    // ============================

    public ExamQuestionResponse createExamQuestion(ExamQuestionRequest dto) {


        Exam exam = examRepository.findById(dto.getExamId())
                //  examQuestionRepository.findByExam(exam);
                .orElseThrow(() ->
                        new RuntimeException("Exam not found."));

        Question question = questionRepository.findById(dto.getQuestionId())
                .orElseThrow(() ->
                        new RuntimeException("Question not found."));

        if (exam.getExamType() == ExamType.SUBJECT_BASED) {

            if (exam.getSubject() == null) {
                throw new BadRequestException(
                        "This subject-based exam has no subject assigned."
                );
            }

            if (question.getSubject() == null ||
                    !exam.getSubject().getSubjectId()
                            .equals(question.getSubject().getSubjectId())) {

                throw new BadRequestException(
                        "Only " + exam.getSubject().getSubjectName()
                                + " questions can be added to this exam."
                );
            }
        }

        if (dto.getMarks() == null) {
            dto.setMarks(question.getMarks());
        }

        validate(dto);

        ExamQuestion examQuestion =
                examQuestionMapper.toEntity(dto, exam, question);

        ExamQuestion saved =
                examQuestionRepository.save(examQuestion);

        return examQuestionMapper.toResponse(saved);

    }

    // ============================
    // Get All
    // ============================

    public List<ExamQuestionResponse> getAllExamQuestions() {


        return examQuestionMapper.toResponseList(
                examQuestionRepository.findAll());

    }

    // ============================
    // Get By ID
    // ============================

    public ExamQuestionResponse getExamQuestionById(Long id) {

        ExamQuestion examQuestion =
                examQuestionRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException("Exam Question not found."));

        return examQuestionMapper.toResponse(examQuestion);

    }

    // ============================
    // Get Questions By Exam
    // ============================

    public List<ExamQuestionResponse> getQuestionsByExam(Long examId) {

        Exam exam = examRepository.findById(examId)
                .orElseThrow(() ->
                        new RuntimeException("Exam not found."));

        return examQuestionMapper.toResponseList(
                examQuestionRepository.findByExamOrderBySequenceAsc(exam));

    }

    // ============================
    // Update
    // ============================

    public ExamQuestionResponse updateExamQuestion(
            Long id,
            ExamQuestionRequest dto) {

        ExamQuestion examQuestion =
                examQuestionRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException("Exam Question not found."));

        validate(dto);

        examQuestion.setMarks(dto.getMarks());
        examQuestion.setSequence(dto.getSequence());

        ExamQuestion updated =
                examQuestionRepository.save(examQuestion);

        return examQuestionMapper.toResponse(updated);

    }

    // ============================
    // Delete
    // ============================

    public void deleteExamQuestion(Long id) {

        examQuestionRepository.deleteById(id);

    }

    // ============================
    // Validation
    // ============================

    private void validate(ExamQuestionRequest dto) {

        if (dto.getMarks() == null ||
                dto.getMarks().doubleValue() <= 0) {

            throw new RuntimeException(
                    "Marks must be greater than zero.");

        }

        if (dto.getSequence() == null ||
                dto.getSequence() <= 0) {

            throw new RuntimeException(
                    "Sequence must be greater than zero.");

        }

    }

}
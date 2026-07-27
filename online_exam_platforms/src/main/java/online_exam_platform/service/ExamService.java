package online_exam_platform.service;

import online_exam_platform.dto.request.ExamRequest;
import online_exam_platform.dto.response.ExamResponse;
import online_exam_platform.entity.Exam;
import online_exam_platform.entity.User;
import online_exam_platform.enums.ExamStatus;
import online_exam_platform.mapper.ExamMapper;
import online_exam_platform.repository.ExamRepository;
import online_exam_platform.repository.UserRepository;
import org.springframework.stereotype.Service;

import online_exam_platform.entity.Subject;
import online_exam_platform.enums.ExamType;
import online_exam_platform.exception.BadRequestException;
import online_exam_platform.exception.ResourceNotFoundException;
import online_exam_platform.repository.SubjectRepository;

import java.util.List;

@Service
public class ExamService {

    private final ExamRepository examRepository;
    private final UserRepository userRepository;
    private final ExamMapper examMapper;
    private final SubjectRepository subjectRepository;

    public ExamService(ExamRepository examRepository,
                       UserRepository userRepository,
                       ExamMapper examMapper, SubjectRepository subjectRepository) {

        this.examRepository = examRepository;
        this.userRepository = userRepository;
        this.examMapper = examMapper;
        this.subjectRepository = subjectRepository;
    }



    // ===========================
    // Create Exam
    // ===========================

    public ExamResponse createExam(ExamRequest dto) {

        User teacher = userRepository.findById(dto.getCreatedBy())
                .orElseThrow(() ->
                        new RuntimeException("Teacher not found."));

        Subject subject = validateAndResolveSubject(dto);

        validateExam(dto);

        Exam exam = examMapper.toEntity(dto, teacher, subject);

        Exam saved = examRepository.save(exam);

        return examMapper.toResponse(saved);
    }

    // ===========================
    // Get All
    // ===========================

    public List<ExamResponse> getAllExams() {

        return examMapper.toResponseList(
                examRepository.findAll());

    }

    // ===========================
    // Get By ID
    // ===========================

    public ExamResponse getExamById(Long id) {

        Exam exam = examRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Exam not found."));

        return examMapper.toResponse(exam);

    }

    // ===========================
    // Update
    // ===========================

    public ExamResponse updateExam(Long id,
                                   ExamRequest dto) {

        Subject subject = validateAndResolveSubject(dto);

        validateExam(dto);

        Exam exam = examRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Exam not found."));

        User teacher = userRepository.findById(dto.getCreatedBy())
                .orElseThrow(() ->
                        new RuntimeException("Teacher not found."));

        validateExam(dto);

        exam.setTitle(dto.getTitle());
        exam.setDescription(dto.getDescription());
        exam.setDurationMinutes(dto.getDurationMinutes());
        exam.setTotalMarks(dto.getTotalMarks());
        exam.setPassingMarks(dto.getPassingMarks());
        exam.setStartTime(dto.getStartTime());
        exam.setEndTime(dto.getEndTime());
        exam.setStatus(dto.getStatus());
        exam.setIsActive(dto.getIsActive());
        exam.setCreatedBy(teacher);
        exam.setExamType(dto.getExamType());
        exam.setSubject(subject);

        return examMapper.toResponse(
                examRepository.save(exam));

    }

    // ===========================
    // Delete
    // ===========================

    public void deleteExam(Long id) {

        examRepository.deleteById(id);

    }

    // ===========================
    // Search
    // ===========================

    public List<ExamResponse> getByStatus(ExamStatus status) {

        return examMapper.toResponseList(
                examRepository.findByStatus(status));

    }
    public List<ExamResponse> getActiveExams() {
        return examMapper.toResponseList(
                examRepository.findByIsActiveTrueAndStatus(
                        ExamStatus.Published
                )
        );
    }

    // ===========================
    // Validation
    // ===========================

    private void validateExam(ExamRequest dto) {

        if (dto.getDurationMinutes() == null ||
                dto.getDurationMinutes() <= 0) {

            throw new RuntimeException(
                    "Duration must be greater than zero.");

        }

        if (dto.getTotalMarks().compareTo(dto.getPassingMarks()) < 0) {

            throw new RuntimeException(
                    "Passing marks cannot exceed total marks.");

        }

        if (dto.getStartTime().isAfter(dto.getEndTime())) {

            throw new RuntimeException(
                    "Start time must be before end time.");

        }

    }

    private Subject validateAndResolveSubject(ExamRequest dto) {

        if (dto.getExamType() == null) {
            throw new BadRequestException(
                    "Choose Subject-Based or General Knowledge exam."
            );
        }

        if (dto.getExamType() == ExamType.GENERAL_KNOWLEDGE) {
            dto.setSubjectId(null);
            return null;
        }

        if (dto.getSubjectId() == null) {
            throw new BadRequestException(
                    "A subject is required for a subject-based exam."
            );
        }

        return subjectRepository.findById(dto.getSubjectId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Subject not found."));
    }

}
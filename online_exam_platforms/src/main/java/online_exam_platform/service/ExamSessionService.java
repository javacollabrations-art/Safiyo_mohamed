package online_exam_platform.service;

import online_exam_platform.dto.request.ExamSessionRequest;
import online_exam_platform.dto.response.ExamSessionResponse;
import online_exam_platform.entity.Exam;
import online_exam_platform.entity.ExamSession;
import online_exam_platform.entity.User;
import online_exam_platform.enums.ExamStatus;
import online_exam_platform.enums.SessionStatus;
import online_exam_platform.mapper.ExamSessionMapper;
import online_exam_platform.repository.ExamRepository;
import online_exam_platform.repository.ExamSessionRepository;
import online_exam_platform.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class ExamSessionService {

    private final ExamSessionRepository examSessionRepository;
    private final UserRepository userRepository;
    private final ExamRepository examRepository;
    private final ExamSessionMapper examSessionMapper;

    public ExamSessionService(
            ExamSessionRepository examSessionRepository,
            UserRepository userRepository,
            ExamRepository examRepository,
            ExamSessionMapper examSessionMapper) {

        this.examSessionRepository = examSessionRepository;
        this.userRepository = userRepository;
        this.examRepository = examRepository;
        this.examSessionMapper = examSessionMapper;
    }

    // ===========================
    // Start Exam
    // ===========================

    public ExamSessionResponse startExam(ExamSessionRequest dto) {

        User student = userRepository.findById(dto.getStudentId())
                .orElseThrow(() ->
                        new RuntimeException("Student not found."));

        Exam exam = examRepository.findById(dto.getExamId())
                .orElseThrow(() ->
                        new RuntimeException("Exam not found."));

        if (!Boolean.TRUE.equals(exam.getIsActive())) {
            throw new RuntimeException("This exam is inactive.");
        }

        if (exam.getStatus() != ExamStatus.Published) {
            throw new RuntimeException("This exam has not been published.");
        }

        LocalDateTime now = LocalDateTime.now();

        if (now.isBefore(exam.getStartTime())) {
            throw new RuntimeException("Exam has not started yet.");
        }

        if (now.isAfter(exam.getEndTime())) {
            throw new RuntimeException("Exam has already ended.");
        }

        Optional<ExamSession> existing =
                examSessionRepository.findByStudentAndExam(student, exam);

        if (existing.isPresent()) {

            ExamSession session = existing.get();

            switch (session.getStatus()) {

                case IN_PROGRESS:
                    return examSessionMapper.toResponse(session);

                case SUBMITTED:
                    throw new RuntimeException("You already submitted this exam.");

                case AUTO_SUBMITTED:
                    throw new RuntimeException("Time limit has ended.");

                case EXPIRED:
                    throw new RuntimeException("Your exam session has expired.");
            }
        }

        ExamSession session =
                examSessionMapper.toEntity(student, exam);

        session.setStartTime(now);
        session.setSubmitted(false);
        session.setStatus(SessionStatus.IN_PROGRESS);

        return examSessionMapper.toResponse(
                examSessionRepository.save(session));

    }

    // ===========================
    // Get All Sessions
    // ===========================

    public List<ExamSessionResponse> getAllSessions() {

        return examSessionMapper.toResponseList(
                examSessionRepository.findAll());

    }

    // ===========================
    // Get Session By ID
    // ===========================

    public ExamSessionResponse getSessionById(Long id) {

        ExamSession session = examSessionRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Session not found."));

        return examSessionMapper.toResponse(session);

    }

    // ===========================
    // Get Student Sessions
    // ===========================

    public List<ExamSessionResponse> getStudentSessions(Long studentId) {

        User student = userRepository.findById(studentId)
                .orElseThrow(() ->
                        new RuntimeException("Student not found."));

        return examSessionMapper.toResponseList(
                examSessionRepository.findByStudentOrderByStartTimeDesc(student));

    }

    // ===========================
    // Get Exam Sessions
    // ===========================

    public List<ExamSessionResponse> getExamSessions(Long examId) {

        Exam exam = examRepository.findById(examId)
                .orElseThrow(() ->
                        new RuntimeException("Exam not found."));

        return examSessionMapper.toResponseList(
                examSessionRepository.findByExamOrderByStartTimeDesc(exam));

    }

    // ===========================
    // Submit Exam
    // ===========================

    public ExamSessionResponse submitExam(Long sessionId) {

        ExamSession session =
                examSessionRepository.findById(sessionId)
                        .orElseThrow(() ->
                                new RuntimeException("Session not found."));

        if (Boolean.TRUE.equals(session.getSubmitted())) {
            throw new RuntimeException("This exam has already been submitted.");
        }

        session.setSubmitted(true);
        session.setEndTime(LocalDateTime.now());
        session.setStatus(SessionStatus.SUBMITTED);

        return examSessionMapper.toResponse(
                examSessionRepository.save(session));

    }

    // ===========================
    // Delete Session
    // ===========================

    public void deleteSession(Long id) {

        examSessionRepository.deleteById(id);

    }

}
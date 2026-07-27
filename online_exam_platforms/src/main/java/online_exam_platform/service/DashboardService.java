package online_exam_platform.service;

import lombok.RequiredArgsConstructor;
import online_exam_platform.dto.response.AdminDashboardResponse;
import online_exam_platform.dto.response.DashboardModels;
import online_exam_platform.dto.response.StudentDashboardResponse;
import online_exam_platform.dto.response.TeacherDashboardResponse;
import online_exam_platform.entity.ActivityLog;
import online_exam_platform.entity.CheatLog;
import online_exam_platform.entity.Exam;
import online_exam_platform.entity.ExamSession;
import online_exam_platform.entity.Result;
import online_exam_platform.entity.User;
import online_exam_platform.enums.ExamStatus;
import online_exam_platform.enums.QuestionType;
import online_exam_platform.enums.ResultStatus;
import online_exam_platform.enums.SessionStatus;
import online_exam_platform.exception.BadRequestException;
import online_exam_platform.exception.ResourceNotFoundException;
import online_exam_platform.repository.ActivityLogRepository;
import online_exam_platform.repository.CheatLogRepository;
import online_exam_platform.repository.ExamRepository;
import online_exam_platform.repository.ExamSessionRepository;
import online_exam_platform.repository.ManualReviewRepository;
import online_exam_platform.repository.QuestionRepository;
import online_exam_platform.repository.ResultRepository;
import online_exam_platform.repository.StudentAnswerRepository;
import online_exam_platform.repository.SubjectRepository;
import online_exam_platform.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DashboardService {

    private static final int DASHBOARD_LIST_LIMIT = 5;

    private final UserRepository userRepository;
    private final SubjectRepository subjectRepository;
    private final QuestionRepository questionRepository;
    private final ExamRepository examRepository;
    private final ExamSessionRepository examSessionRepository;
    private final ResultRepository resultRepository;
    private final ManualReviewRepository manualReviewRepository;
    private final StudentAnswerRepository studentAnswerRepository;
    private final CheatLogRepository cheatLogRepository;
    private final ActivityLogRepository activityLogRepository;

    public AdminDashboardResponse getAdminDashboard() {
        long totalQuestions = questionRepository.count();
        long activeQuestions = questionRepository.countByIsActiveTrue();
        long passed = resultRepository.countByStatus(ResultStatus.PASS);
        long failed = resultRepository.countByStatus(ResultStatus.FAIL);
        long totalResults = resultRepository.count();
        LocalDate today = LocalDate.now();

        return AdminDashboardResponse.builder()
                .generatedAt(LocalDateTime.now())
                .totalUsers(userRepository.count())
                .activeUsers(userRepository.countByStatusTrue())
                .totalStudents(userRepository.countByRoleName("STUDENT"))
                .totalTeachers(userRepository.countByRoleName("TEACHER"))
                .totalAdmins(userRepository.countByRoleName("ADMIN"))
                .totalSubjects(subjectRepository.count())
                .totalQuestions(totalQuestions)
                .activeQuestions(activeQuestions)
                .inactiveQuestions(totalQuestions - activeQuestions)
                .totalExams(examRepository.count())
                .publishedExams(examRepository.countByStatus(ExamStatus.Published))
                .draftExams(examRepository.countByStatus(ExamStatus.Draft))
                .closedExams(examRepository.countByStatus(ExamStatus.Closed))
                .totalExamSessions(examSessionRepository.count())
                .inProgressSessions(examSessionRepository.countByStatus(SessionStatus.IN_PROGRESS))
                .submittedSessions(examSessionRepository.countByStatus(SessionStatus.SUBMITTED))
                .autoSubmittedSessions(examSessionRepository.countByStatus(SessionStatus.AUTO_SUBMITTED))
                .expiredSessions(examSessionRepository.countByStatus(SessionStatus.EXPIRED))
                .sessionsToday(examSessionRepository.countByStartTimeBetween(
                        today.atStartOfDay(), today.atTime(LocalTime.MAX)))
                .totalResults(totalResults)
                .averageScore(round(resultRepository.averagePercentage()))
                .passedStudents(passed)
                .failedStudents(failed)
                .passRate(rate(passed, totalResults))
                .pendingManualReviews(studentAnswerRepository
                        .countByQuestion_QuestionTypeAndIsReviewedFalse(QuestionType.SHORT_ANSWER))
                .completedManualReviews(manualReviewRepository.count())
                .totalCheatEvents(cheatLogRepository.count())
                .totalActivities(activityLogRepository.count())
                .recentExams(examRepository.findTop5ByOrderByCreatedAtDesc().stream()
                        .map(this::toExamSummary).toList())
                .liveSessions(examSessionRepository
                        .findTop10ByStatusOrderByStartTimeDesc(SessionStatus.IN_PROGRESS).stream()
                        .map(this::toSessionSummary).toList())
                .recentActivities(activityLogRepository.findTop8ByOrderByActivityTimeDesc().stream()
                        .map(this::toActivityItem).toList())
                .securityAlerts(cheatLogRepository.findTop5ByOrderByEventTimeDesc().stream()
                        .map(this::toSecurityAlert).toList())
                .activityTrend(buildActivityTrend())
                .examPerformance(buildExamPerformance(resultRepository.findAll()))
                .build();
    }

    public TeacherDashboardResponse getTeacherDashboard(Long teacherId) {
        User teacher = requireUserWithRole(teacherId, "TEACHER");
        long totalQuestions = questionRepository.countByCreatedBy(teacher);
        long activeQuestions = questionRepository.countByCreatedByAndIsActiveTrue(teacher);
        long totalResults = resultRepository.countBySession_Exam_CreatedBy(teacher);
        long passed = resultRepository
                .countBySession_Exam_CreatedByAndStatus(teacher, ResultStatus.PASS);

        return TeacherDashboardResponse.builder()
                .generatedAt(LocalDateTime.now())
                .teacherId(teacher.getUserId())
                .teacherName(teacher.getFullName())
                .totalSubjects(questionRepository.countDistinctSubjectsByTeacher(teacher))
                .totalQuestions(totalQuestions)
                .activeQuestions(activeQuestions)
                .inactiveQuestions(totalQuestions - activeQuestions)
                .totalExams(examRepository.countByCreatedBy(teacher))
                .publishedExams(examRepository.countByCreatedByAndStatus(teacher, ExamStatus.Published))
                .draftExams(examRepository.countByCreatedByAndStatus(teacher, ExamStatus.Draft))
                .closedExams(examRepository.countByCreatedByAndStatus(teacher, ExamStatus.Closed))
                .totalExamSessions(examSessionRepository.countByExam_CreatedBy(teacher))
                .liveSessions(examSessionRepository
                        .countByExam_CreatedByAndStatus(teacher, SessionStatus.IN_PROGRESS))
                .pendingManualReviews(studentAnswerRepository
                        .countByQuestion_CreatedByAndQuestion_QuestionTypeAndIsReviewedFalse(
                                teacher, QuestionType.SHORT_ANSWER))
                .completedManualReviews(manualReviewRepository.countByReviewedBy(teacher))
                .totalResults(totalResults)
                .averageStudentScore(round(resultRepository.averagePercentageByTeacher(teacher)))
                .passRate(rate(passed, totalResults))
                .cheatEvents(cheatLogRepository.countBySession_Exam_CreatedBy(teacher))
                .recentExams(examRepository.findTop5ByCreatedByOrderByCreatedAtDesc(teacher).stream()
                        .map(this::toExamSummary).toList())
                .recentSessions(examSessionRepository
                        .findTop5ByExam_CreatedByOrderByStartTimeDesc(teacher).stream()
                        .map(this::toSessionSummary).toList())
                .recentResults(resultRepository
                        .findTop5BySession_Exam_CreatedByOrderByPublishedAtDesc(teacher).stream()
                        .map(this::toResultSummary).toList())
                .securityAlerts(cheatLogRepository
                        .findTop5BySession_Exam_CreatedByOrderByEventTimeDesc(teacher).stream()
                        .map(this::toSecurityAlert).toList())
                .examPerformance(buildExamPerformance(
                        resultRepository.findBySession_Exam_CreatedBy(teacher)))
                .build();
    }

    public StudentDashboardResponse getStudentDashboard(Long studentId) {
        User student = requireUserWithRole(studentId, "STUDENT");
        LocalDateTime now = LocalDateTime.now();
        List<Result> studentResults = resultRepository.findBySession_StudentOrderByPublishedAtDesc(student);
        List<Exam> availableExams = examRepository
                .findByStatusAndIsActiveTrueAndStartTimeLessThanEqualAndEndTimeGreaterThanEqualOrderByEndTimeAsc(
                        ExamStatus.Published, now, now);
        List<Exam> upcomingExams = examRepository
                .findByStatusAndIsActiveTrueAndStartTimeAfterOrderByStartTimeAsc(
                        ExamStatus.Draft, now);

        long passed = studentResults.stream()
                .filter(result -> result.getStatus() == ResultStatus.PASS).count();
        long failed = studentResults.stream()
                .filter(result -> result.getStatus() == ResultStatus.FAIL).count();
        Result latest = studentResults.stream().findFirst().orElse(null);

        return StudentDashboardResponse.builder()
                .generatedAt(now)
                .studentId(student.getUserId())
                .studentName(student.getFullName())
                .examsTaken(examSessionRepository.countByStudent(student))
                .upcomingExams((long) upcomingExams.size())
                .availableExams((long) availableExams.size())
                .inProgressExams(examSessionRepository
                        .countByStudentAndStatus(student, SessionStatus.IN_PROGRESS))
                .completedExams(examSessionRepository
                        .countByStudentAndStatus(student, SessionStatus.SUBMITTED)
                        + examSessionRepository
                        .countByStudentAndStatus(student, SessionStatus.AUTO_SUBMITTED))
                .passedExams(passed)
                .failedExams(failed)
                .averageScore(average(studentResults))
                .highestScore(max(studentResults))
                .lowestScore(min(studentResults))
                .passRate(rate(passed, studentResults.size()))
                .currentGrade(latest == null ? null : latest.getGrade())
                .latestExamName(latest == null ? null : latest.getSession().getExam().getTitle())
                .latestExamStatus(latest == null || latest.getStatus() == null
                        ? null : latest.getStatus().name())
                .totalCheatEvents(cheatLogRepository.countBySession_Student(student))
                .availableExamList(availableExams.stream().limit(DASHBOARD_LIST_LIMIT)
                        .map(this::toExamSummary).toList())
                .upcomingExamList(upcomingExams.stream().limit(DASHBOARD_LIST_LIMIT)
                        .map(this::toExamSummary).toList())
                .recentAttempts(examSessionRepository.findTop5ByStudentOrderByStartTimeDesc(student)
                        .stream().map(this::toSessionSummary).toList())
                .recentResults(studentResults.stream().limit(DASHBOARD_LIST_LIMIT)
                        .map(this::toResultSummary).toList())
                .build();
    }

    private User requireUserWithRole(Long userId, String roleName) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found."));

        boolean hasRole = user.getUserRoles() != null && user.getUserRoles().stream()
                .filter(Objects::nonNull)
                .map(userRole -> userRole.getRole())
                .filter(Objects::nonNull)
                .map(role -> role.getRoleName())
                .anyMatch(roleName::equalsIgnoreCase);

        if (!hasRole) {
            throw new BadRequestException("User is not assigned the " + roleName + " role.");
        }
        return user;
    }

    private DashboardModels.ExamSummary toExamSummary(Exam exam) {
        return DashboardModels.ExamSummary.builder()
                .examId(exam.getExamId())
                .title(exam.getTitle())
                .status(exam.getStatus())
                .startTime(exam.getStartTime())
                .endTime(exam.getEndTime())
                .durationMinutes(exam.getDurationMinutes())
                .totalMarks(exam.getTotalMarks())
                .attempts(examSessionRepository.countByExam(exam))
                .averageScore(round(resultRepository.averagePercentageByExam(exam)))
                .build();
    }

    private DashboardModels.SessionSummary toSessionSummary(ExamSession session) {
        return DashboardModels.SessionSummary.builder()
                .sessionId(session.getSessionId())
                .studentId(session.getStudent() == null ? null : session.getStudent().getUserId())
                .studentName(session.getStudent() == null ? null : session.getStudent().getFullName())
                .examId(session.getExam() == null ? null : session.getExam().getExamId())
                .examTitle(session.getExam() == null ? null : session.getExam().getTitle())
                .startTime(session.getStartTime())
                .endTime(session.getEndTime())
                .status(session.getStatus())
                .build();
    }

    private DashboardModels.ResultSummary toResultSummary(Result result) {
        Exam exam = result.getSession() == null ? null : result.getSession().getExam();
        return DashboardModels.ResultSummary.builder()
                .resultId(result.getResultId())
                .examId(exam == null ? null : exam.getExamId())
                .examTitle(exam == null ? null : exam.getTitle())
                .obtainedMarks(result.getObtainedMarks())
                .totalMarks(result.getTotalMarks())
                .percentage(result.getPercentage())
                .grade(result.getGrade())
                .status(result.getStatus())
                .publishedAt(result.getPublishedAt())
                .build();
    }

    private DashboardModels.ActivityItem toActivityItem(ActivityLog log) {
        return DashboardModels.ActivityItem.builder()
                .activityId(log.getActivityLogId())
                .userId(log.getUser() == null ? null : log.getUser().getUserId())
                .userName(log.getUser() == null ? null : log.getUser().getFullName())
                .type(log.getActivityType())
                .description(log.getDescription())
                .occurredAt(log.getActivityTime())
                .build();
    }

    private DashboardModels.SecurityAlert toSecurityAlert(CheatLog log) {
        ExamSession session = log.getSession();
        return DashboardModels.SecurityAlert.builder()
                .alertId(log.getCheatLogId())
                .sessionId(session == null ? null : session.getSessionId())
                .studentName(session == null || session.getStudent() == null
                        ? null : session.getStudent().getFullName())
                .examTitle(session == null || session.getExam() == null
                        ? null : session.getExam().getTitle())
                .type(log.getEventType())
                .details(log.getDetails())
                .occurredAt(log.getEventTime())
                .build();
    }

    private List<DashboardModels.DailyActivity> buildActivityTrend() {
        LocalDate firstDay = LocalDate.now().minusDays(6);
        Map<LocalDate, List<ExamSession>> byDay = examSessionRepository
                .findByStartTimeAfter(firstDay.atStartOfDay()).stream()
                .filter(session -> session.getStartTime() != null)
                .collect(Collectors.groupingBy(session -> session.getStartTime().toLocalDate()));

        List<DashboardModels.DailyActivity> trend = new ArrayList<>();
        for (int index = 0; index < 7; index++) {
            LocalDate date = firstDay.plusDays(index);
            List<ExamSession> sessions = byDay.getOrDefault(date, List.of());
            long completed = sessions.stream().filter(session ->
                    session.getStatus() == SessionStatus.SUBMITTED
                            || session.getStatus() == SessionStatus.AUTO_SUBMITTED).count();
            trend.add(DashboardModels.DailyActivity.builder()
                    .date(date)
                    .examAttempts((long) sessions.size())
                    .completedAttempts(completed)
                    .build());
        }
        return trend;
    }

    private List<DashboardModels.ExamPerformance> buildExamPerformance(List<Result> results) {
        Map<Long, List<Result>> byExam = results.stream()
                .filter(result -> result.getSession() != null && result.getSession().getExam() != null)
                .collect(Collectors.groupingBy(
                        result -> result.getSession().getExam().getExamId(),
                        LinkedHashMap::new,
                        Collectors.toList()));

        return byExam.values().stream()
                .map(examResults -> {
                    Exam exam = examResults.get(0).getSession().getExam();
                    long passCount = examResults.stream()
                            .filter(result -> result.getStatus() == ResultStatus.PASS).count();
                    return DashboardModels.ExamPerformance.builder()
                            .examId(exam.getExamId())
                            .examTitle(exam.getTitle())
                            .attempts((long) examResults.size())
                            .averageScore(average(examResults))
                            .passRate(rate(passCount, examResults.size()))
                            .build();
                })
                .sorted(Comparator.comparing(DashboardModels.ExamPerformance::getAttempts).reversed())
                .limit(6)
                .toList();
    }

    private double average(List<Result> results) {
        return round(results.stream().map(Result::getPercentage).filter(Objects::nonNull)
                .mapToDouble(BigDecimal::doubleValue).average().orElse(0));
    }

    private double max(List<Result> results) {
        return round(results.stream().map(Result::getPercentage).filter(Objects::nonNull)
                .mapToDouble(BigDecimal::doubleValue).max().orElse(0));
    }

    private double min(List<Result> results) {
        return round(results.stream().map(Result::getPercentage).filter(Objects::nonNull)
                .mapToDouble(BigDecimal::doubleValue).min().orElse(0));
    }

    private double rate(long numerator, long denominator) {
        return denominator == 0 ? 0 : round((numerator * 100.0) / denominator);
    }

    private double round(Double value) {
        if (value == null || value.isNaN() || value.isInfinite()) {
            return 0;
        }
        return Math.round(value * 100.0) / 100.0;
    }
}

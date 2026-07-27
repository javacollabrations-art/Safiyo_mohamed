package online_exam_platform.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;

@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class TeacherDashboardResponse {
    private LocalDateTime generatedAt;
    private Long teacherId;
    private String teacherName;

    private Long totalSubjects;
    private Long totalQuestions;
    private Long activeQuestions;
    private Long inactiveQuestions;

    private Long totalExams;
    private Long publishedExams;
    private Long draftExams;
    private Long closedExams;
    private Long totalExamSessions;
    private Long liveSessions;

    private Long pendingManualReviews;
    private Long completedManualReviews;
    private Long totalResults;
    private Double averageStudentScore;
    private Double passRate;
    private Long cheatEvents;

    private List<DashboardModels.ExamSummary> recentExams;
    private List<DashboardModels.SessionSummary> recentSessions;
    private List<DashboardModels.ResultSummary> recentResults;
    private List<DashboardModels.SecurityAlert> securityAlerts;
    private List<DashboardModels.ExamPerformance> examPerformance;
}

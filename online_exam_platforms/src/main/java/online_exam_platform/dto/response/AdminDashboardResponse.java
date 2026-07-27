package online_exam_platform.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;

@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class AdminDashboardResponse {
    private LocalDateTime generatedAt;

    private Long totalUsers;
    private Long activeUsers;
    private Long totalStudents;
    private Long totalTeachers;
    private Long totalAdmins;

    private Long totalSubjects;
    private Long totalQuestions;
    private Long activeQuestions;
    private Long inactiveQuestions;

    private Long totalExams;
    private Long publishedExams;
    private Long draftExams;
    private Long closedExams;

    private Long totalExamSessions;
    private Long inProgressSessions;
    private Long submittedSessions;
    private Long autoSubmittedSessions;
    private Long expiredSessions;
    private Long sessionsToday;

    private Long totalResults;
    private Double averageScore;
    private Long passedStudents;
    private Long failedStudents;
    private Double passRate;

    private Long pendingManualReviews;
    private Long completedManualReviews;
    private Long totalCheatEvents;
    private Long totalActivities;

    private List<DashboardModels.ExamSummary> recentExams;
    private List<DashboardModels.SessionSummary> liveSessions;
    private List<DashboardModels.ActivityItem> recentActivities;
    private List<DashboardModels.SecurityAlert> securityAlerts;
    private List<DashboardModels.DailyActivity> activityTrend;
    private List<DashboardModels.ExamPerformance> examPerformance;
}

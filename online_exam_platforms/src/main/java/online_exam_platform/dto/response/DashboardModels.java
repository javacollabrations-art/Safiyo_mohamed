package online_exam_platform.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import online_exam_platform.enums.ActivityType;
import online_exam_platform.enums.CheatEventType;
import online_exam_platform.enums.ExamStatus;
import online_exam_platform.enums.ResultStatus;
import online_exam_platform.enums.SessionStatus;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

/** Small, reusable view models consumed by all role dashboards. */
public final class DashboardModels {

    private DashboardModels() {
    }

    @Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
    public static class ExamSummary {
        private Long examId;
        private String title;
        private ExamStatus status;
        private LocalDateTime startTime;
        private LocalDateTime endTime;
        private Integer durationMinutes;
        private BigDecimal totalMarks;
        private Long attempts;
        private Double averageScore;
    }

    @Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
    public static class SessionSummary {
        private Long sessionId;
        private Long studentId;
        private String studentName;
        private Long examId;
        private String examTitle;
        private LocalDateTime startTime;
        private LocalDateTime endTime;
        private SessionStatus status;
    }

    @Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
    public static class ResultSummary {
        private Long resultId;
        private Long examId;
        private String examTitle;
        private BigDecimal obtainedMarks;
        private BigDecimal totalMarks;
        private BigDecimal percentage;
        private String grade;
        private ResultStatus status;
        private LocalDateTime publishedAt;
    }

    @Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
    public static class ActivityItem {
        private Long activityId;
        private Long userId;
        private String userName;
        private ActivityType type;
        private String description;
        private LocalDateTime occurredAt;
    }

    @Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
    public static class SecurityAlert {
        private Long alertId;
        private Long sessionId;
        private String studentName;
        private String examTitle;
        private CheatEventType type;
        private String details;
        private LocalDateTime occurredAt;
    }

    @Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
    public static class DailyActivity {
        private LocalDate date;
        private Long examAttempts;
        private Long completedAttempts;
    }

    @Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
    public static class ExamPerformance {
        private Long examId;
        private String examTitle;
        private Long attempts;
        private Double averageScore;
        private Double passRate;
    }
}

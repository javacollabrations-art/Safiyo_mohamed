package online_exam_platform.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;

@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class StudentDashboardResponse {
    private LocalDateTime generatedAt;
    private Long studentId;
    private String studentName;

    private Long examsTaken;
    private Long upcomingExams;
    private Long availableExams;
    private Long inProgressExams;
    private Long completedExams;

    private Long passedExams;
    private Long failedExams;
    private Double averageScore;
    private Double highestScore;
    private Double lowestScore;
    private Double passRate;
    private String currentGrade;
    private String latestExamName;
    private String latestExamStatus;
    private Long totalCheatEvents;

    private List<DashboardModels.ExamSummary> availableExamList;
    private List<DashboardModels.ExamSummary> upcomingExamList;
    private List<DashboardModels.SessionSummary> recentAttempts;
    private List<DashboardModels.ResultSummary> recentResults;
}

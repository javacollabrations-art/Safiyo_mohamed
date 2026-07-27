package online_exam_platform.dto.request;

import lombok.*;

import online_exam_platform.enums.ExamStatus;
import online_exam_platform.enums.ExamType;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ExamRequest {

    private String title;

    private String description;

    private Integer durationMinutes;

    private BigDecimal totalMarks;

    private BigDecimal passingMarks;

    private LocalDateTime startTime;

    private LocalDateTime endTime;

    private ExamStatus status;

    private ExamType examType;

    private Long subjectId;

    private Boolean isActive;

    private Long createdBy;

}
package online_exam_platform.dto.response;

import lombok.*;
import online_exam_platform.enums.SessionStatus;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ExamSessionResponse {

    private Long sessionId;

    private Long studentId;

    private String studentName;

    private Long examId;

    private String examTitle;

    private LocalDateTime startTime;

    private LocalDateTime endTime;

    private Boolean submitted;

    private SessionStatus status;

}
package online_exam_platform.dto.request;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ExamSessionRequest {

    private Long studentId;

    private Long examId;

}
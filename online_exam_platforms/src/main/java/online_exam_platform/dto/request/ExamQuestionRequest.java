package online_exam_platform.dto.request;

import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ExamQuestionRequest {

    private Long examId;

    private Long questionId;

    private BigDecimal marks;

    private Integer sequence;

}
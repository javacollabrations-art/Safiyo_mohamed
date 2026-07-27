package online_exam_platform.dto.response;

import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ExamQuestionResponse {

    private Long examQuestionId;

    private Long examId;

    private String examTitle;

    private Long questionId;

    private String questionText;

    private BigDecimal marks;

    private Integer sequence;

}
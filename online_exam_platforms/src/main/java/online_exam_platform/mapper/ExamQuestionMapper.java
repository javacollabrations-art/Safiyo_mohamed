package online_exam_platform.mapper;

import online_exam_platform.dto.request.ExamQuestionRequest;
import online_exam_platform.dto.response.ExamQuestionResponse;
import online_exam_platform.entity.Exam;
import online_exam_platform.entity.ExamQuestion;
import online_exam_platform.entity.Question;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class ExamQuestionMapper {

    public ExamQuestion toEntity(ExamQuestionRequest dto,
                                 Exam exam,
                                 Question question){

        ExamQuestion examQuestion = new ExamQuestion();

        examQuestion.setExam(exam);
        examQuestion.setQuestion(question);
        examQuestion.setMarks(dto.getMarks());
        examQuestion.setSequence(dto.getSequence());

        return examQuestion;

    }

    public ExamQuestionResponse toResponse(
            ExamQuestion examQuestion){

        ExamQuestionResponse response =
                new ExamQuestionResponse();

        response.setExamQuestionId(
                examQuestion.getExamQuestionId());

        response.setExamId(
                examQuestion.getExam().getExamId());

        response.setExamTitle(
                examQuestion.getExam().getTitle());

        response.setQuestionId(
                examQuestion.getQuestion().getQuestionId());

        response.setQuestionText(
                examQuestion.getQuestion().getQuestionText());

        response.setMarks(
                examQuestion.getMarks());

        response.setSequence(
                examQuestion.getSequence());

        return response;

    }

    public List<ExamQuestionResponse> toResponseList(
            List<ExamQuestion> list){

        List<ExamQuestionResponse> responses =
                new ArrayList<>();

        for(ExamQuestion examQuestion : list){

            responses.add(toResponse(examQuestion));

        }

        return responses;

    }

}
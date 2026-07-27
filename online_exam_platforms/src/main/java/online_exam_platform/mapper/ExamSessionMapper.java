package online_exam_platform.mapper;

import online_exam_platform.dto.response.ExamSessionResponse;
import online_exam_platform.entity.Exam;
import online_exam_platform.entity.ExamSession;
import online_exam_platform.entity.User;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class ExamSessionMapper {

    public ExamSession toEntity(User student,
                                Exam exam){

        ExamSession session = new ExamSession();

        session.setStudent(student);
        session.setExam(exam);

        return session;

    }

    public ExamSessionResponse toResponse(
            ExamSession session){

        ExamSessionResponse response =
                new ExamSessionResponse();

        response.setSessionId(session.getSessionId());

        response.setStudentId(
                session.getStudent().getUserId());

        response.setStudentName(
                session.getStudent().getFullName());

        response.setExamId(
                session.getExam().getExamId());

        response.setExamTitle(
                session.getExam().getTitle());

        response.setStartTime(
                session.getStartTime());

        response.setEndTime(
                session.getEndTime());

        response.setSubmitted(
                session.getSubmitted());

        response.setStatus(
                session.getStatus());

        return response;

    }

    public List<ExamSessionResponse> toResponseList(
            List<ExamSession> sessions){

        List<ExamSessionResponse> responses =
                new ArrayList<>();

        for(ExamSession session : sessions){

            responses.add(toResponse(session));

        }

        return responses;

    }

}
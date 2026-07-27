package online_exam_platform.mapper;

import online_exam_platform.dto.request.ExamRequest;
import online_exam_platform.dto.response.ExamResponse;
import online_exam_platform.entity.Exam;
import online_exam_platform.entity.Subject;
import online_exam_platform.entity.User;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class ExamMapper {

    public Exam toEntity(
            ExamRequest dto,
            User teacher,
            Subject subject
    ){

        Exam exam = new Exam();

        exam.setTitle(dto.getTitle());
        exam.setDescription(dto.getDescription());
        exam.setDurationMinutes(dto.getDurationMinutes());
        exam.setTotalMarks(dto.getTotalMarks());
        exam.setPassingMarks(dto.getPassingMarks());
        exam.setStartTime(dto.getStartTime());
        exam.setEndTime(dto.getEndTime());
        exam.setStatus(dto.getStatus());
        exam.setIsActive(dto.getIsActive());
        exam.setCreatedBy(teacher);
        exam.setExamType(dto.getExamType());
        exam.setSubject(subject);

        return exam;

    }

    public ExamResponse toResponse(Exam exam) {

        ExamResponse response = new ExamResponse();

        response.setExamId(exam.getExamId());
        response.setTitle(exam.getTitle());
        response.setDescription(exam.getDescription());
        response.setDurationMinutes(exam.getDurationMinutes());
        response.setTotalMarks(exam.getTotalMarks());
        response.setPassingMarks(exam.getPassingMarks());
        response.setStartTime(exam.getStartTime());
        response.setEndTime(exam.getEndTime());
        response.setStatus(exam.getStatus());
        response.setIsActive(exam.getIsActive());
        response.setCreatedAt(exam.getCreatedAt());

        if (exam.getCreatedBy() != null) {

            response.setCreatedById(exam.getCreatedBy().getUserId());
            response.setCreatedByName(exam.getCreatedBy().getFullName());

        }
        response.setExamType(exam.getExamType());

        if (exam.getSubject() != null) {
            response.setSubjectId(exam.getSubject().getSubjectId());
            response.setSubjectName(exam.getSubject().getSubjectName());
        }

        return response;

    }

    public List<ExamResponse> toResponseList(List<Exam> exams) {

        List<ExamResponse> responses = new ArrayList<>();

        for (Exam exam : exams) {

            responses.add(toResponse(exam));

        }

        return responses;

    }

}
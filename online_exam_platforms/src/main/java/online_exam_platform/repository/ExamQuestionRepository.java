package online_exam_platform.repository;

import online_exam_platform.entity.Exam;
import online_exam_platform.entity.ExamQuestion;
import online_exam_platform.entity.Question;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ExamQuestionRepository
        extends JpaRepository<ExamQuestion,Long> {

    List<ExamQuestion> findByExam(Exam exam);
    List<ExamQuestion> findByExamOrderBySequenceAsc(Exam exam);

    boolean existsByExamAndQuestion(
            Exam exam,
            Question question);

}
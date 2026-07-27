package online_exam_platform.repository;

import online_exam_platform.entity.Exam;
import online_exam_platform.entity.ExamSession;
import online_exam_platform.entity.Question;
import online_exam_platform.entity.User;
import online_exam_platform.enums.SessionStatus;
import org.springframework.data.jpa.repository.JpaRepository;


import java.util.List;
import java.util.Optional;

public interface ExamSessionRepository extends JpaRepository<ExamSession, Long> {

    List<ExamSession> findByStudent(User student);
    List<ExamSession> findByStudentOrderByStartTimeDesc(User student);

    List<ExamSession> findByExam(Exam exam);
    List<ExamSession> findByExamOrderByStartTimeDesc(Exam exam);


//    boolean existsByExamAndQuestion(Exam exam, Question question);

    Optional<ExamSession> findByStudentAndExam(User student, Exam exam);

    long count();

    long countByStatus(SessionStatus status);

    long countByStudent(User student);

    long countByExam(Exam exam);

    long countByStudentAndStatus(User student, SessionStatus status);

    long countByExam_CreatedBy(User teacher);

    long countByExam_CreatedByAndStatus(User teacher, SessionStatus status);

    long countByStartTimeBetween(java.time.LocalDateTime from, java.time.LocalDateTime to);

    List<ExamSession> findTop5ByOrderByStartTimeDesc();

    List<ExamSession> findTop5ByExam_CreatedByOrderByStartTimeDesc(User teacher);

    List<ExamSession> findTop5ByStudentOrderByStartTimeDesc(User student);

    List<ExamSession> findTop10ByStatusOrderByStartTimeDesc(SessionStatus status);

    List<ExamSession> findByStartTimeAfter(java.time.LocalDateTime startTime);

}

//import org.springframework.data.jpa.repository.Query;
//import org.springframework.data.repository.query.Param;
//    @Query("""
//        SELECT es
//        FROM ExamSession es
//        JOIN es.exam e
//        JOIN e.questions q
//        WHERE q.id = :questionId
//    """)
//    Optional<ExamSession> findByQuestionId(
//            @Param("questionId") Long questionId
//    );

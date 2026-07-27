package online_exam_platform.repository;

import online_exam_platform.entity.Exam;
import online_exam_platform.enums.ExamStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.time.LocalDateTime;

public interface ExamRepository extends JpaRepository<Exam, Long> {

    List<Exam> findByStatus(ExamStatus status);

    List<Exam> findByIsActive(Boolean isActive);

    long count();

    long countByStatus(ExamStatus status);

    long countByCreatedBy(online_exam_platform.entity.User createdBy);

    long countByCreatedByAndStatus(online_exam_platform.entity.User createdBy, ExamStatus status);

    List<Exam> findTop5ByOrderByCreatedAtDesc();

    List<Exam> findTop5ByCreatedByOrderByCreatedAtDesc(online_exam_platform.entity.User createdBy);

    List<Exam> findByStatusAndIsActiveTrueAndStartTimeAfterOrderByStartTimeAsc(
            ExamStatus status, LocalDateTime startTime);

    List<Exam> findByStatusAndIsActiveTrueAndStartTimeLessThanEqualAndEndTimeGreaterThanEqualOrderByEndTimeAsc(
            ExamStatus status, LocalDateTime startTime, LocalDateTime endTime);

    List<Exam> findByIsActiveTrueAndStatus(ExamStatus status);

}

package online_exam_platform.entity;

import jakarta.persistence.*;
import lombok.*;
import online_exam_platform.enums.SessionStatus;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "exam_sessions")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ExamSession {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "session_id")
    private Long sessionId;

    @ManyToOne
    @JoinColumn(name = "student_id")
    private User student;

    @ManyToOne
    @JoinColumn(name = "exam_id")
    private Exam exam;

    @Column(name = "start_time")
    private LocalDateTime startTime;

    @Column(name = "end_time")
    private LocalDateTime endTime;

    private Boolean submitted = false;

    @Enumerated(EnumType.STRING)
    private SessionStatus status;

    @OneToMany(mappedBy = "session",
            cascade = CascadeType.ALL,
            orphanRemoval = true)
    private List<StudentAnswer> studentAnswers = new ArrayList<>();

    @OneToOne(mappedBy = "session",
            cascade = CascadeType.ALL,
            orphanRemoval = true)
    private Result result;

    @OneToMany(mappedBy = "session",
            cascade = CascadeType.ALL,
            orphanRemoval = true)
    private List<CheatLog> cheatLogs = new ArrayList<>();

    @PrePersist
    public void prePersist() {

        if (startTime == null)
            startTime = LocalDateTime.now();

        if (submitted == null)
            submitted = false;

        if (status == null)
            status = SessionStatus.IN_PROGRESS;

    }

}
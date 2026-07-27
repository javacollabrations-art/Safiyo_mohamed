-- Evalora - Member 4
-- Tables: exams, exam_questions, exam_sessions
-- Execute after Members 1 and 2, and before Member 3.

BEGIN;

CREATE TABLE IF NOT EXISTS exams (
    exam_id BIGSERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    duration_minutes INTEGER NOT NULL,
    total_marks NUMERIC(6,2),
    passing_marks NUMERIC(6,2),
    start_time TIMESTAMP,
    end_time TIMESTAMP,
    status VARCHAR(20) NOT NULL DEFAULT 'Draft',
    exam_type VARCHAR(30) NOT NULL DEFAULT 'GENERAL_KNOWLEDGE',
    subject_id BIGINT,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_by BIGINT,
    CONSTRAINT chk_exams_duration
        CHECK (duration_minutes > 0),
    CONSTRAINT chk_exams_status
        CHECK (status IN ('Draft', 'Published', 'Closed')),
    CONSTRAINT chk_exams_type
        CHECK (exam_type IN ('SUBJECT_BASED', 'GENERAL_KNOWLEDGE')),
    CONSTRAINT chk_exams_time
        CHECK (end_time IS NULL OR start_time IS NULL OR end_time > start_time),
    CONSTRAINT chk_exams_marks
        CHECK (
            total_marks IS NULL OR
            (total_marks >= 0 AND passing_marks IS NOT NULL AND passing_marks >= 0 AND passing_marks <= total_marks)
        ),
    CONSTRAINT fk_exams_subject
        FOREIGN KEY (subject_id) REFERENCES subjects(subject_id),
    CONSTRAINT fk_exams_creator
        FOREIGN KEY (created_by) REFERENCES users(user_id)
);

CREATE TABLE IF NOT EXISTS exam_questions (
    exam_question_id BIGSERIAL PRIMARY KEY,
    exam_id BIGINT NOT NULL,
    question_id BIGINT NOT NULL,
    marks NUMERIC(5,2),
    sequence INTEGER,
    CONSTRAINT uq_exam_questions_exam_question UNIQUE (exam_id, question_id),
    CONSTRAINT chk_exam_questions_marks
        CHECK (marks IS NULL OR marks > 0),
    CONSTRAINT fk_exam_questions_exam
        FOREIGN KEY (exam_id) REFERENCES exams(exam_id) ON DELETE CASCADE,
    CONSTRAINT fk_exam_questions_question
        FOREIGN KEY (question_id) REFERENCES questions(question_id)
);

CREATE TABLE IF NOT EXISTS exam_sessions (
    session_id BIGSERIAL PRIMARY KEY,
    student_id BIGINT NOT NULL,
    exam_id BIGINT NOT NULL,
    start_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    end_time TIMESTAMP,
    submitted BOOLEAN NOT NULL DEFAULT FALSE,
    status VARCHAR(20) NOT NULL DEFAULT 'IN_PROGRESS',
    CONSTRAINT chk_exam_sessions_status
        CHECK (status IN ('IN_PROGRESS', 'SUBMITTED', 'AUTO_SUBMITTED', 'EXPIRED')),
    CONSTRAINT chk_exam_sessions_time
        CHECK (end_time IS NULL OR start_time IS NULL OR end_time >= start_time),
    CONSTRAINT fk_exam_sessions_student
        FOREIGN KEY (student_id) REFERENCES users(user_id),
    CONSTRAINT fk_exam_sessions_exam
        FOREIGN KEY (exam_id) REFERENCES exams(exam_id)
);

CREATE INDEX IF NOT EXISTS idx_exams_creator_id
    ON exams(created_by);

CREATE INDEX IF NOT EXISTS idx_exams_subject_id
    ON exams(subject_id);

CREATE INDEX IF NOT EXISTS idx_exams_active_status
    ON exams(is_active, status);

CREATE INDEX IF NOT EXISTS idx_exam_questions_exam_sequence
    ON exam_questions(exam_id, sequence);

CREATE INDEX IF NOT EXISTS idx_exam_sessions_student_id
    ON exam_sessions(student_id);

CREATE INDEX IF NOT EXISTS idx_exam_sessions_exam_id
    ON exam_sessions(exam_id);

CREATE INDEX IF NOT EXISTS idx_exam_sessions_status_start
    ON exam_sessions(status, start_time DESC);

COMMIT;

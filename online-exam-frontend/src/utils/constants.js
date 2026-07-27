export const ROLES = Object.freeze({
  ADMIN: 'ADMIN',
  TEACHER: 'TEACHER',
  STUDENT: 'STUDENT',
});

export const ROLE_HOME = {
  [ROLES.ADMIN]: '/app/admin',
  [ROLES.TEACHER]: '/app/teacher',
  [ROLES.STUDENT]: '/app/student',
};

export const EXAM_STATUS = ['Draft', 'Published', 'Closed'];
export const QUESTION_TYPES = ['MCQ', 'TRUE_FALSE', 'SHORT_ANSWER'];
export const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

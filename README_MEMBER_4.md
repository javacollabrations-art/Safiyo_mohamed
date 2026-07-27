# Evalora Member 4 - Exams, Sessions and Integration

## Ownership

- Database: `exams`, `exam_questions`, `exam_sessions`
- Backend: exams, exam questions and exam sessions
- Frontend: exam management, builder, available exams and exam-taking flow
- Integration: shared React files, dashboards, common UI, project configuration, Maven setup and common backend infrastructure

Member 4 receives the shared files so the four members do not push duplicate copies of `App.jsx`, `resourceServices.js`, layouts, assets or build configuration.

## Database order

Run Member 1 and Member 2 SQL first. Then run `database/03_member_4_exams_sessions.sql`. Member 3 SQL runs last.

## Add to the shared repository

Extract this ZIP into the root of the cloned Evalora repository.

```bash
git checkout -b member-4-exams-integration
git add .
git commit -m "feat: add exams sessions and project integration"
git push -u origin member-4-exams-integration
```

Because this ZIP contains shared project setup, merge this branch first or immediately after the repository's initial branch is created. Merge the database scripts in execution order: Member 1, Member 2, Member 4, Member 3.

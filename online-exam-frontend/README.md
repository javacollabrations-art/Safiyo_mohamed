# Evalora React Frontend

Evalora is the React 18 frontend for the supplied Spring Boot Online Examination Platform. It uses React Router 6.28 (the router release compatible with React 18), Axios, Tailwind CSS, Recharts, Lucide icons, and a locally installed Public Sans font.

## 1. Start the Java backend

1. Create the PostgreSQL database named `online_exam_platform`.
2. Run the corrected project SQL in the `DataBase` folder.
3. Confirm the username and password in `online_exam_platforms/src/main/resources/application.properties`.
4. Start Spring Boot:

```bash
cd online_exam_platforms
./mvnw spring-boot:run
```

Windows PowerShell:

```powershell
cd online_exam_platforms
.\mvnw.cmd spring-boot:run
```

The API should run at `http://localhost:8080`.

## 2. Start the React frontend

```bash
cd online-exam-frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

Development uses Vite's `/api` proxy to `http://localhost:8080`. If the API uses another address, change the proxy target in `vite.config.js` or copy `.env.example` to `.env` and set a full `VITE_API_BASE_URL`.

For production, copy `.env.production.example` to `.env.production` and enter the deployed Java API URL.

## Java configuration variables

The backend works with defaults on a beginner's local computer, but every important setting can also come from an environment variable:

| Variable | Local default |
| --- | --- |
| `DB_URL` | `jdbc:postgresql://localhost:5432/online_exam_platform` |
| `DB_USERNAME` | `postgres` |
| `DB_PASSWORD` | `root` |
| `SERVER_PORT` | `8080` |
| `APP_AUTH_SECRET` | Development-only fallback secret |
| `APP_CORS_ALLOWED_ORIGINS` | `http://localhost:5173,http://127.0.0.1:5173` |

The React equivalents are centralized in `src/config/appConfig.js`; components never hardcode the API location.

## Demo accounts from the supplied SQL

| Role | Email | Password |
| --- | --- | --- |
| Admin | `ahmed@gmail.com` | `123456` |
| Teacher | `fatima@gmail.com` | `123456` |
| Student | `mohamed@gmail.com` | `123456` |

## Access model

- Admin: dashboard, users/roles, all examinations, subjects, activity and integrity logs.
- Teacher: dashboard, own examinations, exam builder, question bank, manual reviews, and student results.
- Student: dashboard, active examinations, monitored exam sessions, answer submission, and personal results.

The Java login endpoint now returns a signed eight-hour token. Axios sends it as a Bearer token, Spring Security validates it, and both frontend routes and API routes apply role rules.

## Folder guide

```text
src/
├── assets/       Local logo and downloaded source photography
├── components/   Reusable public, dashboard, and routing components
├── context/      Authentication state
├── data/         Role-based navigation
├── hooks/        API, title, and scroll-reveal hooks
├── layouts/      Public and protected application shells
├── pages/        Admin, Teacher, Student, Auth, and Public pages
├── services/     Axios client and backend resource services
└── utils/        Roles, constants, and formatters
```

## Image credits

The source photographs are downloaded into `src/assets` so the interface does not depend on remote image URLs:

- Students collaborating: Unsplash photo `1523240795612-9a054b0db644`
- Classroom: Unsplash photo `1509062522246-3755977927d7`
- Laptop workspace: Unsplash photo `1516321318423-f06f85e504b3`

Review the [Unsplash License](https://unsplash.com/license) before public deployment.

## Production notes

- Replace `app.auth.secret` in `application.properties` with a long random environment value.
- Migrate existing plain-text database passwords to BCrypt before a real production launch.
- Restrict CORS to the deployed frontend URL.
- Add ownership checks so a teacher can access only their examinations and a student only their sessions/results at the service layer.

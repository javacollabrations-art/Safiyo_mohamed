import {
  Activity,
  BarChart3,
  ClipboardCheck,
  FileQuestion,
  LockKeyhole,
  ScanSearch,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

const items = [
  [
    UsersRound,
    "User and role management",
    "Create accounts and assign Admin, Teacher, or Student responsibilities.",
  ],
  [
    ClipboardCheck,
    "Examination lifecycle",
    "Manage drafts, published examinations, schedules, duration, and marks.",
  ],
  [
    FileQuestion,
    "Structured question bank",
    "Support MCQ, true/false, and short-answer formats with difficulty levels.",
  ],
  [
    LockKeyhole,
    "Secure exam sessions",
    "Track starts, submissions, expiration, and session status.",
  ],
  [
    ScanSearch,
    "Manual answer reviews",
    "Give teachers a focused workflow for feedback and awarded marks.",
  ],
  [
    BarChart3,
    "Performance analytics",
    "See averages, pass rates, grades, attempts, and exam comparisons.",
  ],
  [
    ShieldCheck,
    "Integrity monitoring",
    "Record suspicious session events for review and accountability.",
  ],
  [
    Activity,
    "Activity timeline",
    "Understand key actions across the examination platform.",
  ],
];

export default function FeaturesPage() {
  useDocumentTitle("Platform Features");
  return (
    <>
      <section className="bg-canvas/65 py-24">
        <div className="container-site text-center">
          <p className="eyebrow">The complete platform</p>
          <h1 className="mx-auto mt-6 max-w-4xl text-5xl font-extrabold uppercase tracking-[-.05em] text-white sm:text-7xl">
            Every tool connected to one examination flow.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-400">
            Built directly around the Java backend’s users, roles, subjects,
            questions, exams, sessions, answers, reviews, results, activity
            logs, and security events.
          </p>
        </div>
      </section>
      <section className="bg-[#090b0c]/90 py-24">
        <div className="container-site grid border-l border-t border-white/10 md:grid-cols-2 lg:grid-cols-4">
          {items.map(([Icon, title, text], index) => (
            <article
              key={title}
              className="card-lift group min-h-[300px] border-b border-r border-white/10 bg-[#111415] p-7"
            >
              <span className="text-xs font-semibold text-primary">
                {String(index + 1).padStart(2, "0")}.
              </span>
              <Icon className="mt-12 text-primary" size={29} />
              <h2 className="mt-8 text-xl font-semibold text-white">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-500 group-hover:text-slate-300">
                {text}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

import {
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  CheckCircle2,
  ClipboardList,
  Clock3,
  GraduationCap,
  Layers3,
  LockKeyhole,
  Play,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "../../components/common/Reveal";
import heroImage from "../../assets/hero-students.jpg";
import teacherImage from "../../assets/teacher-laptop.jpg";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

const features = [
  {
    number: "01.",
    icon: ClipboardList,
    title: "Exam management",
    text: "Build, schedule, publish, and monitor examinations from one focused workspace.",
  },
  {
    number: "02.",
    icon: BookOpenCheck,
    title: "Intelligent question bank",
    text: "Organize MCQ, true/false, and short-answer questions by subject and difficulty.",
  },
  {
    number: "03.",
    icon: BarChart3,
    title: "Results that explain",
    text: "Turn marks into clear grades, pass rates, trends, and actionable performance insight.",
  },
];

const roles = [
  {
    icon: ShieldCheck,
    title: "Administrator",
    text: "Manage users, roles, subjects, platform activity, and examination oversight.",
  },
  {
    icon: UsersRound,
    title: "Teacher",
    text: "Create exams, manage questions, review answers, and understand class results.",
  },
  {
    icon: GraduationCap,
    title: "Student",
    text: "Discover available exams, complete assessments, and follow personal progress.",
  },
];

export default function HomePage() {
  useDocumentTitle("Smart Online Examination Platform");
  return (
    <>
      <section className="relative min-h-[720px] overflow-hidden bg-canvas/70">
        <div className="pointer-events-none absolute -left-32 top-24 h-80 w-80 rotate-45 border-[44px] border-white/[0.035]" />
        <div className="container-site grid min-h-[720px] items-stretch lg:grid-cols-[.92fr_1.08fr]">
          <div className="relative z-10 flex flex-col justify-center py-20 lg:pr-16">
            <p className="eyebrow">Fair assessment. Clear progress.</p>
            <h1 className="heading-display mt-6">
              Examinations built for{" "}
              <span className="text-primary">better learning.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-slate-400">
              Evalora connects every stage of assessment—from questions and
              secure exam sessions to grading, reviews, and performance insight.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/login" className="btn-primary">
                Enter your workspace <ArrowRight size={17} />
              </Link>
              <Link to="/features" className="btn-outline">
                <Play size={16} /> Explore the platform
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-xs font-semibold text-slate-500">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-primary" />
                Role-based access
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-primary" />
                Live monitoring
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-primary" />
                Instant results
              </span>
            </div>
          </div>
          <div className="relative min-h-[520px] overflow-hidden lg:min-h-full">
            <img
              src={heroImage}
              alt="Students collaborating with laptops"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div aria-hidden="true" className="image-gradient-overlay" />
            <div className="absolute bottom-0 left-0 grid w-full grid-cols-2 bg-primary-gradient text-ink sm:w-[78%]">
              <div className="border-r border-black/15 p-6 sm:p-8">
                <p className="text-4xl font-bold">3</p>
                <p className="mt-2 text-[10px] uppercase tracking-[.24em] text-ink/60">
                  Connected roles
                </p>
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-4xl font-bold">360°</p>
                <p className="mt-2 text-[10px] uppercase tracking-[.24em] text-ink/60">
                  Exam visibility
                </p>
              </div>
            </div>
            <div className="float-motion absolute right-5 top-5 rounded-xl border border-white/10 bg-[#151718]/95 p-5 text-white shadow-lift backdrop-blur">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-primary/10 text-primary">
                  <LockKeyhole size={19} />
                </span>
                <div>
                  <p className="text-xs font-bold">Secure session</p>
                  <p className="mt-1 text-[10px] text-slate-500">
                    Monitoring active
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#090b0c]/90 py-24">
        <div className="container-site">
          <Reveal>
            <div className="max-w-3xl">
              <p className="eyebrow">One platform. Complete assessment flow.</p>
              <h2 className="mt-5 text-4xl font-bold tracking-[-.04em] text-white sm:text-5xl">
                Everything your institution needs to examine with confidence.
              </h2>
            </div>
          </Reveal>
          <div className="mt-14 grid border-l border-t border-white/10 lg:grid-cols-3">
            {features.map(({ number, icon: Icon, title, text }) => (
              <Reveal key={title}>
                <article className="card-lift group min-h-[330px] border-b border-r border-white/10 bg-[#111415]/95 p-8 sm:p-10">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-primary">
                      {number}
                    </span>
                    <Icon className="text-primary" size={32} />
                  </div>
                  <h3 className="mt-24 text-2xl font-semibold tracking-tight text-white">
                    {title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-slate-500 group-hover:text-slate-300">
                    {text}
                  </p>
                  <ArrowRight className="home-feature-arrow mt-6 text-primary" />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary-gradient py-16 text-ink">
        <div className="container-site grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["99.9%", "Platform availability", Clock3],
            ["100%", "Role-aware navigation", Layers3],
            ["3", "Question formats", ClipboardList],
            ["1", "Unified workspace", Sparkles],
          ].map(([value, label, Icon]) => (
            <div key={label} className="text-center">
              <Icon className="mx-auto text-ink/45" size={28} />
              <p className="mt-4 text-5xl font-bold tracking-[-.05em]">
                {value}
              </p>
              <p className="mt-3 text-[10px] font-semibold uppercase tracking-[.25em] text-ink/60">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-canvas/75 py-24">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <img
                src={teacherImage}
                alt="Teacher working on an online assessment"
                className="h-[560px] w-full object-cover"
              />
              <div aria-hidden="true" className="image-gradient-overlay" />
              <div className="absolute -bottom-6 -right-2 rounded-xl border border-white/10 bg-ink p-7 text-white sm:right-[-24px]">
                <p className="text-3xl font-semibold">Simple by design.</p>
                <p className="mt-2 text-sm text-white/50">
                  Powerful in daily use.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal>
            <div className="lg:pl-12">
              <p className="eyebrow">Designed around people</p>
              <h2 className="mt-5 text-4xl font-bold tracking-[-.04em] text-white sm:text-5xl">
                A focused space for every role.
              </h2>
              <p className="mt-6 text-sm leading-7 text-slate-400">
                Each person sees the tools and information they need. Nothing
                more, nothing confusing.
              </p>
              <div className="mt-9 space-y-3">
                {roles.map(({ icon: Icon, title, text }) => (
                  <div
                    key={title}
                    className="card-lift group rounded-xl border border-white/10 bg-[#131617] p-5"
                  >
                    <div className="flex gap-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-primary-gradient text-ink">
                        <Icon size={20} />
                      </span>
                      <div>
                        <h3 className="font-semibold text-white">{title}</h3>
                        <p className="mt-1 text-sm leading-6 text-slate-500">
                          {text}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/features" className="btn-primary mt-8">
                See every capability <ArrowRight size={17} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#090b0c]/90 py-24">
        <div className="container-site">
          <Reveal>
            <div className="text-center">
              <p className="eyebrow">A clear four-step journey</p>
              <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-bold tracking-[-.04em] text-white sm:text-5xl">
                From preparation to progress, without the paperwork.
              </h2>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-px bg-white/10 md:grid-cols-4">
            {[
              [
                "01",
                "Prepare",
                "Create subjects, questions, and examination structure.",
              ],
              [
                "02",
                "Publish",
                "Set the schedule and make the exam available.",
              ],
              [
                "03",
                "Complete",
                "Students take monitored, timed exam sessions.",
              ],
              [
                "04",
                "Improve",
                "Review results and use insight to guide learning.",
              ],
            ].map(([number, title, text]) => (
              <div key={number} className="bg-[#131617] p-7 sm:p-9">
                <span className="text-sm font-semibold text-primary">
                  {number}
                </span>
                <h3 className="mt-16 text-2xl font-semibold text-white">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-500">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary-gradient py-20 text-ink">
        <div className="container-site flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.3em] text-ink/55">
              Ready to begin?
            </p>
            <h2 className="mt-4 text-4xl font-bold tracking-[-.04em] sm:text-5xl">
              Make every examination count.
            </h2>
          </div>
          <Link
            to="/login"
            className="motion-cta inline-flex items-center gap-3 rounded-lg bg-ink px-8 py-4 text-sm font-semibold text-white"
          >
            Open Evalora <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

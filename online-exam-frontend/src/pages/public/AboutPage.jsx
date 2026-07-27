import { CheckCircle2, Compass, Eye, HeartHandshake } from "lucide-react";
import classroom from "../../assets/classroom.jpg";
import { Reveal } from "../../components/common/Reveal";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

export default function AboutPage() {
  useDocumentTitle("About");
  return (
    <>
      <section className="bg-ink/80 py-24 text-white">
        <div className="container-site">
          <p className="eyebrow">About Evalora</p>
          <h1 className="mt-6 max-w-4xl text-5xl font-extrabold uppercase leading-[1.02] tracking-[-.05em] sm:text-7xl">
            Assessment should clarify learning—not complicate it.
          </h1>
        </div>
      </section>
      <section className="bg-[#090b0c]/90 py-24">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="relative overflow-hidden">
              <img
                src={classroom}
                alt="Modern classroom"
                className="h-[560px] w-full object-cover"
              />
              <div aria-hidden="true" className="image-gradient-overlay" />
            </div>
          </Reveal>
          <Reveal>
            <div className="lg:pl-10">
              <p className="eyebrow">Our purpose</p>
              <h2 className="mt-5 text-4xl font-bold tracking-[-.04em] text-white">
                Give institutions a clearer way to prepare, deliver, and
                understand examinations.
              </h2>
              <p className="mt-6 text-sm leading-8 text-slate-400">
                Evalora brings administrators, teachers, and students into one
                reliable assessment workflow. Its design stays calm and direct,
                while the platform handles the complex relationships between
                exams, questions, sessions, answers, reviews, and results.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  "Consistent role-based experiences",
                  "Evidence-led performance insight",
                  "Secure and traceable exam activity",
                ].map((item) => (
                  <p
                    key={item}
                    className="flex items-center gap-3 text-sm font-semibold"
                  >
                    <CheckCircle2 className="text-primary" size={19} />
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="bg-canvas/75 py-20">
        <div className="container-site grid gap-px bg-white/10 md:grid-cols-3">
          {[
            [
              Compass,
              "Mission",
              "Make dependable digital assessment accessible to every learning institution.",
            ],
            [
              Eye,
              "Vision",
              "A learning world where every result becomes useful direction.",
            ],
            [
              HeartHandshake,
              "Values",
              "Fairness, clarity, accountability, and steady improvement.",
            ],
          ].map(([Icon, title, text]) => (
            <article key={title} className="card-lift bg-[#131617] p-9">
              <Icon className="text-primary" size={28} />
              <h3 className="mt-10 text-2xl font-semibold text-white">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-500">{text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

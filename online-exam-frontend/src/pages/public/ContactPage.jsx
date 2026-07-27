import {
  Github,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useState } from 'react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const WHATSAPP_URL =
  'https://chat.whatsapp.com/IokfSVHMYZI8YaNXOrdBoh';
const GITHUB_URL =
  'https://github.com/javacollabrations-art/online-exam-platform';

const contactMethods = [
  {
    icon: Mail,
    label: 'Email',
    value: 'support@evalora.app',
    href: 'mailto:support@evalora.app',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+252 61 000 0000',
    href: 'tel:+252610000000',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp Community',
    value: 'Join our community',
    href: WHATSAPP_URL,
    external: true,
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'View the project source code',
    href: GITHUB_URL,
    external: true,
  },
  {
    icon: MapPin,
    label: 'Office',
    value: 'Mogadishu, Somalia',
  },
];

export default function ContactPage() {
  useDocumentTitle('Contact');
  const [sent, setSent] = useState(false);

  return (
    <section className="bg-canvas/65 py-24">
      <div className="container-site grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="eyebrow">Talk to us</p>
          <h1 className="mt-5 text-5xl font-extrabold uppercase tracking-[-.05em] text-white">
            Let’s improve your examination flow.
          </h1>
          <p className="mt-6 text-sm leading-7 text-slate-400">
            Tell us what your institution needs and our team will
            help you plan the next step. You can also join our
            WhatsApp community or explore the project on GitHub.
          </p>

          <div className="mt-10 space-y-5">
            {contactMethods.map(
              ({ icon: Icon, label, value, href, external }) => {
                const content = (
                  <>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-primary-gradient text-ink transition-transform duration-300 group-hover:-translate-y-1">
                      <Icon size={20} />
                    </span>
                    <span>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        {label}
                      </span>
                      <span className="mt-1 block text-sm font-semibold text-white transition-colors group-hover:text-primary">
                        {value}
                      </span>
                    </span>
                  </>
                );

                if (!href) {
                  return (
                    <div key={label} className="flex items-center gap-4">
                      {content}
                    </div>
                  );
                }

                return (
                  <a
                    key={label}
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="group flex w-fit items-center gap-4 rounded-xl p-1"
                    aria-label={
                      external ? `${label}: ${value}` : undefined
                    }
                  >
                    {content}
                  </a>
                );
              },
            )}
          </div>
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            setSent(true);
          }}
          className="surface p-7 sm:p-10"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label>
              <span className="label">Full name</span>
              <input
                className="input"
                required
                placeholder="Your name"
              />
            </label>

            <label>
              <span className="label">Email address</span>
              <input
                className="input"
                type="email"
                required
                placeholder="you@example.com"
              />
            </label>
          </div>

          <label className="mt-5 block">
            <span className="label">Institution</span>
            <input
              className="input"
              placeholder="School or university"
            />
          </label>

          <label className="mt-5 block">
            <span className="label">How can we help?</span>
            <textarea
              className="input min-h-36 resize-y"
              required
              placeholder="Tell us about your examination needs"
            />
          </label>

          <button className="btn-primary mt-6" type="submit">
            Send inquiry
          </button>

          {sent && (
            <p className="mt-5 rounded-lg border border-emerald-400/20 bg-emerald-500/10 p-3 text-sm text-emerald-300">
              Thank you. This frontend demo received your message;
              connect this form to your preferred email service for
              delivery.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

import {
  ArrowUpRight,
  Github,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Logo } from '../common/Logo';

const WHATSAPP_URL =
  'https://chat.whatsapp.com/IokfSVHMYZI8YaNXOrdBoh';
const GITHUB_URL =
  'https://github.com/javacollabrations-art/online-exam-platform';

export function PublicFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-site grid gap-12 py-16 lg:grid-cols-[1.4fr_.8fr_.8fr_1.15fr]">
        <div>
          <Logo light />
          <p className="mt-6 max-w-sm text-sm leading-7 text-white/50">
            A modern examination workspace for administrators,
            teachers, and students—built around clarity, fairness,
            and reliable results.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[.2em]">
            Explore
          </h3>
          <div className="mt-5 space-y-3 text-sm text-white/55">
            <Link className="block hover:text-white" to="/about">
              About Evalora
            </Link>
            <Link className="block hover:text-white" to="/features">
              Platform features
            </Link>
            <Link className="block hover:text-white" to="/login">
              Sign in
            </Link>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[.2em]">
            Roles
          </h3>
          <div className="mt-5 space-y-3 text-sm text-white/55">
            <p>Administrators</p>
            <p>Teachers</p>
            <p>Students</p>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[.2em]">
            Talk to us
          </h3>

          <div className="mt-5 space-y-4 text-sm text-white/55">
            <a
              href="mailto:support@evalora.app"
              className="flex items-center gap-3 hover:text-primary"
            >
              <Mail size={17} className="shrink-0 text-primary" />
              <span>support@evalora.app</span>
            </a>

            <a
              href="tel:+252610000000"
              className="flex items-center gap-3 hover:text-primary"
            >
              <Phone size={17} className="shrink-0 text-primary" />
              <span>+252 61 000 0000</span>
            </a>

            <p className="flex items-center gap-3">
              <MapPin size={17} className="shrink-0 text-primary" />
              <span>Mogadishu, Somalia</span>
            </p>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 hover:text-primary"
            >
              <MessageCircle
                size={17}
                className="shrink-0 text-primary"
              />
              <span>Join WhatsApp Community</span>
            </a>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 hover:text-primary"
            >
              <Github size={17} className="shrink-0 text-primary" />
              <span>View GitHub Project</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-4 py-6 text-[11px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Evalora. All rights
            reserved.
          </p>
          <Link
            to="/contact"
            className="flex items-center gap-2 text-white"
          >
            Build a smarter assessment culture
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </footer>
  );
}

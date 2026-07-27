import {
  ArrowUpRight,
  Github,
  Menu,
  MessageCircle,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Logo } from '../common/Logo';

const WHATSAPP_URL =
  'https://chat.whatsapp.com/IokfSVHMYZI8YaNXOrdBoh';
const GITHUB_URL =
  'https://github.com/javacollabrations-art/online-exam-platform';

const links = [
  ['Home.', '/'],
  ['About.', '/about'],
  ['Platform.', '/features'],
  ['Contact.', '/contact'],
];

export function PublicHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="border-b border-white/5 bg-[#070809] py-2.5 text-white">
        <div className="container-site flex items-center justify-between gap-4 text-[11px]">
          <p className="hidden text-white/45 lg:block">
            Secure assessment, measurable progress.
          </p>

          <div className="flex w-full items-center justify-center gap-4 sm:justify-end lg:w-auto">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-semibold text-white/70 hover:text-primary"
              aria-label="Join the Evalora WhatsApp community"
            >
              <MessageCircle size={14} className="text-primary" />
              <span className="hidden sm:inline">
                Join WhatsApp Community
              </span>
              <span className="sm:hidden">WhatsApp</span>
            </a>

            <span
              aria-hidden="true"
              className="h-4 w-px bg-white/15"
            />

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-semibold text-white/70 hover:text-primary"
              aria-label="View the Evalora project on GitHub"
            >
              <Github size={14} className="text-primary" />
              <span className="hidden sm:inline">
                View GitHub Project
              </span>
              <span className="sm:hidden">GitHub</span>
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0d0e]/90 text-white backdrop-blur-xl">
        <div className="container-site flex h-[88px] items-center justify-between">
          <Logo />

          <nav className="hidden items-center gap-9 lg:flex">
            {links.map(([label, to]) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `relative py-8 text-sm font-semibold after:absolute after:bottom-5 after:left-0 after:h-px after:bg-primary ${
                    isActive
                      ? 'text-white after:w-full'
                      : 'text-slate-400 after:w-0 hover:text-white hover:after:w-full'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link to="/login" className="btn-outline">
              Sign in
            </Link>
            <Link to="/login" className="btn-primary">
              Open workspace <ArrowUpRight size={17} />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            className="grid h-11 w-11 place-items-center rounded-lg border border-white/15 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {open && (
          <nav className="border-t border-white/10 bg-[#0b0d0e] p-5 lg:hidden">
            {links.map(([label, to]) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                className="block border-b border-white/10 py-4 text-sm font-semibold"
              >
                {label}
              </NavLink>
            ))}

            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="btn-primary mt-5 w-full"
            >
              Open workspace
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}

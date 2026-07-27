import { Link } from 'react-router-dom';
import logoMark from '../../assets/logo-mark.svg';

export function Logo({ light = false, compact = false }) {
  return (
    <Link to="/" className="inline-flex items-center gap-3" aria-label="Evalora home">
      <img src={logoMark} alt="" className="h-11 w-11" />
      {!compact && (
        <span className="leading-none text-white">
          <span className="block text-xl font-extrabold tracking-[-0.04em]">Evalora</span>
          <span className={`mt-1 block text-[9px] font-semibold uppercase tracking-[0.25em] ${light ? 'text-white/55' : 'text-slate-400'}`}>
            Examination cloud
          </span>
        </span>
      )}
    </Link>
  );
}

import { X } from 'lucide-react';

export function Modal({ open, title, children, onClose, width = 'max-w-2xl' }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-ink/65 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
      <div className={`my-8 w-full ${width} rounded-2xl border border-white/10 bg-[#131617] text-white shadow-lift`}>
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
          <button onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full text-slate-400 hover:bg-white/10 hover:text-primary" aria-label="Close"><X size={20} /></button>
        </div>
        <div className="max-h-[75vh] overflow-y-auto p-6">{children}</div>
      </div>
    </div>
  );
}

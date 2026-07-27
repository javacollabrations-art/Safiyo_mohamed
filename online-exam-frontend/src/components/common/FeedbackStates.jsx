import { AlertCircle, Inbox, LoaderCircle, RefreshCw } from 'lucide-react';

export function LoadingState({ label = 'Loading your workspace' }) {
  return <div className="grid min-h-56 place-items-center"><div className="text-center"><LoaderCircle className="spinner-motion mx-auto mb-3 text-primary" size={28} /><p className="text-sm text-slate-500">{label}…</p></div></div>;
}

export function ErrorState({ message, onRetry }) {
  return <div className="surface p-8 text-center"><AlertCircle className="mx-auto mb-3 text-wine" /><h3 className="font-semibold">Something needs attention</h3><p className="mx-auto mt-2 max-w-lg text-sm text-slate-500">{message}</p>{onRetry && <button onClick={onRetry} className="btn-outline mt-5"><RefreshCw size={15} /> Try again</button>}</div>;
}

export function EmptyState({ title = 'Nothing here yet', text = 'New records will appear here.' }) {
  return <div className="py-16 text-center"><Inbox className="mx-auto mb-3 text-slate-400" size={34} /><h3 className="font-semibold text-slate-200">{title}</h3><p className="mt-1 text-sm text-slate-500">{text}</p></div>;
}

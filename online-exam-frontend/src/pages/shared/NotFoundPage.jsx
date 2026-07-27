import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="grid min-h-screen place-items-center bg-[#0c0e0f]/50 p-6 text-white">
      <div className="surface p-10 text-center">
        <p className="text-8xl font-semibold tracking-[-.08em] text-primary">
          404
        </p>
        <h1 className="mt-5 text-3xl font-semibold">
          This page was not found.
        </h1>
        <p className="mt-3 text-sm text-white/50">
          The link may be outdated or the page may have moved.
        </p>
        <Link
          className="mt-7 inline-flex items-center gap-2 bg-[#131617] px-6 py-3 text-sm font-semibold text-white"
          to="/"
        >
          <ArrowLeft size={17} />
          Go home
        </Link>
      </div>
    </div>
  );
}

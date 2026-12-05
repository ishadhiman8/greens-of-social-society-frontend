import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageMeta from '../components/PageMeta';

export default function NotFoundPage() {
  return (
    <>
      <PageMeta title="Page Not Found" />
      <section className="flex min-h-[60vh] items-center justify-center bg-[#F4FAF3] px-4 py-20 text-center">
        <div className="max-w-md rounded-3xl border border-[#006B32]/15 bg-white p-10 shadow-sm">
          <span className="inline-block rounded-full bg-[#F4FAF3] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#006B32]">
            404
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold text-[#004D26]">
            Page Not Found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#24352B]/80">
            The page you are looking for could not be found. Return to the homepage to explore
            GREENS OF SOCIAL SOCIETY.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#006B32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#004D26]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </section>
    </>
  );
}

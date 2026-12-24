import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { profile } from '../data/profile';

export default function NotFound() {
  useEffect(() => {
    document.title = `Page Not Found — ${profile.name}`;
  }, []);

  return (
    <main className="editorial-container flex min-h-screen flex-col items-start justify-center py-28">
      <span className="font-meta text-[#C65D3A]">Error 404</span>
      <h1 className="display-section mt-4 text-[#F3F1EB]">
        This page could not be found.
      </h1>
      <p className="lead-copy mt-6 max-w-md text-[#9A968E]">
        The route you requested does not exist or may have moved.
      </p>
      <Link
        to="/"
        className="mt-10 inline-flex items-center gap-2 border border-[#F3F1EB] bg-[#F3F1EB] px-6 py-3 font-meta text-[#0E0E0D] transition-colors hover:bg-[#C65D3A] hover:border-[#C65D3A] hover:text-[#F3F1EB]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Return Home
      </Link>
    </main>
  );
}

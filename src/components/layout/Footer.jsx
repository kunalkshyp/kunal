import { ArrowUp } from 'lucide-react';
import { profile } from '../../data/profile';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="hairline-t bg-[#0A0A09]/75 backdrop-blur-md py-12">
      <div className="editorial-container flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <p className="font-editorial text-2xl text-[#F3F1EB]">
            {profile.name}
          </p>
          <p className="font-meta text-[#9A968E]">
            {profile.role} &middot; {profile.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={profile.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-meta text-[#9A968E] transition-colors hover:text-[#F3F1EB]"
          >
            GitHub
          </a>
          <a
            href={profile.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-meta text-[#9A968E] transition-colors hover:text-[#F3F1EB]"
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 font-meta text-[#F3F1EB] transition-colors hover:text-[#C65D3A]"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="editorial-container mt-10 pt-6 hairline-t flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-meta text-[#9A968E]">
          &copy; {year} {profile.name}
        </p>
        <p className="font-meta text-[#9A968E]">
          Built with curiosity and engineering rigor.
        </p>
      </div>
    </footer>
  );
}

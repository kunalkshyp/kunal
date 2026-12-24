import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SpotlightCard from '../reactbits/SpotlightCard';

function ProjectVisual({ project, featured }) {
  const aspectClass = featured ? 'aspect-[16/10] lg:aspect-[4/3]' : 'aspect-[4/3]';

  return (
    <SpotlightCard
      theme="dark"
      spotlightColor="#C65D3A"
      intensity={0.18}
      spotlightSize={300}
      borderGlow={0.45}
      flare={false}
      style={{
        '--spotlight-card-surface': '#161614',
        '--spotlight-card-shadow': 'none',
      }}
      className={`!rounded-none !p-0 relative w-full ${aspectClass} overflow-hidden border border-[#292824] transition-colors duration-300 group-hover:border-[#F3F1EB]/60`}
    >
      {/* Subtle architectural blueprint grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, #292824 1px, transparent 1px), linear-gradient(to bottom, #292824 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Domain-specific geometric motif */}
      <div className="absolute inset-0 flex items-center justify-center p-8 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
        {project.slug === 'suem' && (
          <svg
            viewBox="0 0 240 160"
            className="w-full max-w-[16rem] text-[#F3F1EB]"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="120" cy="80" r="54" stroke="currentColor" strokeWidth="1" opacity="0.28" />
            <circle cx="120" cy="80" r="34" stroke="currentColor" strokeWidth="1" opacity="0.7" />
            <ellipse cx="120" cy="80" rx="54" ry="20" stroke="currentColor" strokeWidth="1" opacity="0.85" />
            <ellipse cx="120" cy="80" rx="20" ry="54" stroke="currentColor" strokeWidth="1" opacity="0.45" />
            <line x1="40" y1="80" x2="200" y2="80" stroke="#C65D3A" strokeWidth="1.2" />
            <circle cx="120" cy="80" r="4" fill="#C65D3A" />
          </svg>
        )}

        {project.slug === 'fasalmitra' && (
          <svg
            viewBox="0 0 240 160"
            className="w-full max-w-[16rem] text-[#F3F1EB]"
            fill="none"
            aria-hidden="true"
          >
            <rect x="44" y="28" width="152" height="104" stroke="currentColor" strokeWidth="1" opacity="0.28" />
            <path d="M120 124V44" stroke="currentColor" strokeWidth="1.2" opacity="0.75" />
            <path d="M120 92C96 92 80 76 80 54C102 54 120 70 120 92Z" stroke="currentColor" strokeWidth="1" opacity="0.85" />
            <path d="M120 76C144 76 160 60 160 38C138 38 120 54 120 76Z" stroke="#C65D3A" strokeWidth="1.3" />
            <path d="M56 124H184" stroke="currentColor" strokeWidth="1" opacity="0.45" />
          </svg>
        )}

        {project.slug === 'fireready' && (
          <svg
            viewBox="0 0 240 160"
            className="w-full max-w-[16rem] text-[#F3F1EB]"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="120" cy="80" r="18" stroke="#C65D3A" strokeWidth="1.4" />
            <circle cx="120" cy="80" r="36" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" opacity="0.7" />
            <circle cx="120" cy="80" r="54" stroke="currentColor" strokeWidth="1" opacity="0.28" />
            <circle cx="120" cy="80" r="4" fill="#C65D3A" />
            <line x1="120" y1="20" x2="120" y2="38" stroke="currentColor" strokeWidth="1" opacity="0.7" />
            <line x1="120" y1="122" x2="120" y2="140" stroke="currentColor" strokeWidth="1" opacity="0.7" />
            <line x1="60" y1="80" x2="78" y2="80" stroke="currentColor" strokeWidth="1" opacity="0.7" />
            <line x1="162" y1="80" x2="180" y2="80" stroke="currentColor" strokeWidth="1" opacity="0.7" />
          </svg>
        )}
      </div>

      <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
        <span className="font-meta text-[0.62rem] text-[#9A968E]">
          Plate {project.id}
        </span>
        <span className="font-meta text-[0.62rem] text-[#9A968E]">
          {project.slug.toUpperCase()}
        </span>
      </div>

      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
        <span className="font-meta text-[0.62rem] text-[#9A968E]">
          Case Study
        </span>
        <span className="inline-flex h-7 w-7 items-center justify-center border border-[#292824] bg-[#0E0E0D] text-[#F3F1EB] transition-colors duration-200 group-hover:border-[#C65D3A] group-hover:bg-[#C65D3A]">
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </SpotlightCard>
  );
}

export default function ProjectCard({ project, featured = false }) {
  return (
    <article
      className={`group flex flex-col ${
        featured ? 'lg:grid lg:grid-cols-12 lg:gap-12 lg:items-end' : 'gap-6'
      }`}
    >
      <Link
        to={`/work/${project.slug}`}
        className={`block ${featured ? 'lg:col-span-7' : ''}`}
        aria-label={`View ${project.title} case study`}
      >
        <ProjectVisual project={project} featured={featured} />
      </Link>

      <div
        className={`flex flex-col ${
          featured ? 'lg:col-span-5 mt-6 lg:mt-0 lg:pb-2' : ''
        }`}
      >
        <div className="flex items-baseline justify-between gap-4 border-b border-[#292824] pb-3">
          <span className="font-meta text-[#C65D3A]">{project.id}</span>
          <span className="font-meta text-[0.64rem] text-[#9A968E] text-right">
            {project.category}
          </span>
        </div>

        <h3
          className={`font-editorial mt-5 text-[#F3F1EB] transition-colors group-hover:text-[#C65D3A] ${
            featured
              ? 'text-4xl md:text-5xl lg:text-[3.5rem] leading-[0.98]'
              : 'text-3xl md:text-4xl leading-[1.02]'
          }`}
        >
          <Link to={`/work/${project.slug}`}>{project.title}</Link>
        </h3>

        <p className="mt-4 text-[0.95rem] leading-relaxed text-[#9A968E]">
          {project.shortDescription}
        </p>

        <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1.5" aria-label="Technology stack">
          {project.stack.slice(0, featured ? 6 : 4).map((tech) => (
            <li key={tech} className="font-meta text-[0.64rem] text-[#F3F1EB]/75">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center gap-5">
          <Link
            to={`/work/${project.slug}`}
            className="inline-flex items-center gap-1.5 border-b border-[#F3F1EB] pb-1 font-meta text-[0.68rem] text-[#F3F1EB] transition-colors hover:border-[#C65D3A] hover:text-[#C65D3A]"
          >
            Read Case Study
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-meta text-[0.68rem] text-[#9A968E] transition-colors hover:text-[#F3F1EB]"
            >
              GitHub
            </a>
          )}

          {project.links.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="font-meta text-[0.68rem] text-[#9A968E] transition-colors hover:text-[#F3F1EB]"
            >
              Live Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

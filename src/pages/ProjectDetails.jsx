import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';
import { profile } from '../data/profile';
import NotFound from './NotFound';

const CASE_STUDY_SECTIONS = [
  { key: 'overview', index: '01', label: 'Overview' },
  { key: 'problem', index: '02', label: 'Problem Statement' },
  { key: 'motivation', index: '03', label: 'Motivation' },
  { key: 'solution', index: '04', label: 'Proposed Solution' },
  { key: 'architecture', index: '05', label: 'Architecture' },
  { key: 'implementation', index: '06', label: 'Implementation' },
  { key: 'challenges', index: '07', label: 'Engineering Challenges' },
  { key: 'outcomes', index: '08', label: 'Outcomes' },
];

export default function ProjectDetails() {
  const { slug } = useParams();
  const projectIndex = projects.findIndex(
    (item) => item.slug.toLowerCase() === String(slug).toLowerCase()
  );
  const project = projectIndex >= 0 ? projects[projectIndex] : null;
  const nextProject =
    projectIndex >= 0 ? projects[(projectIndex + 1) % projects.length] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
    if (project) {
      document.title = `${project.title} — ${profile.name}`;
    }
  }, [project]);

  if (!project) {
    return <NotFound />;
  }

  return (
    <main className="editorial-container min-h-screen pt-28 pb-24">
      <Link
        to="/#work"
        className="inline-flex items-center gap-2 font-meta text-[0.68rem] text-[#9A968E] transition-colors hover:text-[#F3F1EB]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Back to Selected Work
      </Link>

      <header className="mt-10 border-b border-[#292824] pb-12">
        <span className="font-meta text-[#C65D3A]">
          Project {project.id} &middot; {project.category}
        </span>
        <h1 className="display-section mt-4 text-[#F3F1EB]">{project.title}</h1>
        <p className="lead-copy mt-6 max-w-2xl text-[#9A968E]">
          {project.shortDescription}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          {project.links.github ? (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#F3F1EB] bg-[#F3F1EB] px-5 py-2.5 font-meta text-[0.68rem] text-[#0E0E0D] transition-colors hover:border-[#C65D3A] hover:bg-[#C65D3A] hover:text-[#F3F1EB]"
            >
              View Repository
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span className="border border-[#292824] px-4 py-2 font-meta text-[0.64rem] text-[#9A968E]">
              Repository link pending
            </span>
          )}

          {project.links.demo ? (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#292824] px-5 py-2.5 font-meta text-[0.68rem] text-[#F3F1EB] transition-colors hover:border-[#F3F1EB]"
            >
              Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span className="border border-[#292824] px-4 py-2 font-meta text-[0.64rem] text-[#9A968E]">
              Live demo pending
            </span>
          )}
        </div>
      </header>

      <section className="mt-12 border-b border-[#292824] pb-12">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <h2 className="md:col-span-3 font-meta text-[0.68rem] text-[#9A968E]">
            Technology Stack
          </h2>
          <ul className="md:col-span-9 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="border border-[#292824] bg-[#161614] px-3 py-1.5 font-meta text-[0.66rem] text-[#F3F1EB]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="divide-y divide-[#292824]">
        {CASE_STUDY_SECTIONS.map((section) => {
          const content = project.caseStudy[section.key];
          const isPlaceholder =
            typeof content === 'string' && content.startsWith('Placeholder:');

          return (
            <section
              key={section.key}
              className="py-10 md:py-12 grid grid-cols-1 gap-4 md:grid-cols-12"
            >
              <div className="md:col-span-3 flex items-baseline gap-3">
                <span className="font-meta text-[0.64rem] text-[#C65D3A]">
                  {section.index}
                </span>
                <h2 className="font-meta text-[0.68rem] text-[#F3F1EB]">
                  {section.label}
                </h2>
              </div>

              <div className="md:col-span-9">
                <p
                  className={`max-w-[66ch] text-[1.02rem] leading-relaxed ${
                    isPlaceholder
                      ? 'italic text-[#9A968E]/75'
                      : 'text-[#F3F1EB]/90'
                  }`}
                >
                  {content}
                </p>
              </div>
            </section>
          );
        })}
      </div>

      {nextProject && (
        <nav
          aria-label="Next project"
          className="mt-16 border-t border-[#F3F1EB]/75 pt-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <span className="font-meta text-[0.64rem] text-[#9A968E]">
              Next Case Study
            </span>
            <p className="font-editorial mt-2 text-3xl md:text-4xl text-[#F3F1EB]">
              {nextProject.title}
            </p>
          </div>
          <Link
            to={`/work/${nextProject.slug}`}
            className="inline-flex items-center gap-2 border-b border-[#F3F1EB] pb-1 font-meta text-[0.68rem] text-[#F3F1EB] transition-colors hover:border-[#C65D3A] hover:text-[#C65D3A]"
          >
            Explore Project
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </nav>
      )}
    </main>
  );
}

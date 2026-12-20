import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Github, ImageIcon } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';
import { TiltCard } from '../components/TiltCard';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { projects } from '../data';

export default function Projects() {
  useDocumentMeta({
    title: 'Projects',
    description:
      'Explore AI, full-stack, and computational drug discovery projects by Golla Raja Venkata Satya Sai Nadh.',
  });

  return (
    <PageTransition>
      <section className="py-4 sm:py-8">
        <Reveal>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Selected Work
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl">
            Projects
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Applications spanning AI-powered verification, role-based enterprise procurement, and
            AI-assisted molecular design. Select any project for the full breakdown.
          </p>
        </Reveal>

        <StaggerGroup className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <StaggerItem key={project.slug} className="h-full">
              <TiltCard className="group flex h-full flex-col rounded-2xl">
                {/* Screenshot placeholder / image area */}
                <Link
                  to={`/projects/${project.slug}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden border-b border-slate-800/80 bg-gradient-to-br from-slate-900 via-[#0a1324] to-cyan-950/35"
                  aria-label={`View ${project.shortTitle} details`}
                >
                  {project.screenshot ? (
                    <img
                      src={project.screenshot}
                      alt={project.screenshotAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300 transition-transform duration-300 group-hover:scale-110">
                        <ImageIcon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-display text-xs font-medium tracking-wide text-slate-300">
                        {project.screenshotLabel}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        Add image in public/images/ & update data.ts
                      </span>
                    </div>
                  )}

                  {/* Year & optional Ongoing badge */}
                  <div className="absolute left-3 top-3 flex items-center gap-2">
                    <span className="rounded-full border border-slate-700/80 bg-[#07090f]/80 px-2.5 py-0.5 text-[11px] font-medium text-slate-200 backdrop-blur-md">
                      {project.year}
                    </span>
                    {project.status === 'Ongoing' && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/45 bg-cyan-400/15 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-200 backdrop-blur-md">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300" />
                        Ongoing
                      </span>
                    )}
                  </div>
                </Link>

                {/* Card content */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="group/title inline-block focus-visible:outline-cyan-400"
                  >
                    <h2 className="font-display text-xl font-bold text-slate-100 transition-colors group-hover/title:text-cyan-300">
                      {project.shortTitle}
                    </h2>
                  </Link>

                  <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-400">
                    {project.summary}
                  </p>

                  {/* Tech chips */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-slate-700/80 bg-slate-900/70 px-2 py-0.5 text-[11px] font-medium text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-800/70 pt-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-400/10 px-3 py-1.5 text-xs font-medium text-cyan-200 transition hover:border-cyan-300 hover:bg-cyan-400/20"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live</span>
                      </a>
                    )}

                    <Link
                      to={`/projects/${project.slug}`}
                      className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-cyan-300 transition hover:text-cyan-200"
                    >
                      <span>Details</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>
    </PageTransition>
  );
}

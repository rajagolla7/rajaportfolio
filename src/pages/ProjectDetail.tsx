import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  ImageIcon,
  Layers,
  Wrench,
} from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { Reveal } from '../components/Reveal';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { projects } from '../data';

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((item) => item.slug === slug);
  const project = index >= 0 ? projects[index] : undefined;

  useDocumentMeta({
    title: project ? project.shortTitle : 'Project Not Found',
    description: project?.summary ?? 'The requested project could not be found.',
  });

  if (!project) {
    return (
      <PageTransition>
        <section className="glass-card mx-auto my-12 max-w-xl rounded-2xl p-8 text-center sm:p-10">
          <AlertCircle className="mx-auto h-10 w-10 text-cyan-400" aria-hidden="true" />
          <h1 className="mt-4 font-display text-2xl font-bold text-slate-100">
            Project not found
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            We couldn&apos;t locate a project matching &ldquo;{slug}&rdquo;.
          </p>
          <Link
            to="/projects"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>
        </section>
      </PageTransition>
    );
  }

  const prevProject = projects[(index - 1 + projects.length) % projects.length];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <PageTransition>
      <article className="py-4 sm:py-8">
        <Reveal>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition hover:text-cyan-300"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-slate-700/80 bg-slate-900/70 px-3 py-1 text-xs font-medium text-slate-200">
              {project.year}
            </span>
            {project.status === 'Ongoing' && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/45 bg-cyan-400/15 px-3 py-1 text-xs font-semibold text-cyan-200">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300" />
                Ongoing
              </span>
            )}
          </div>

          <h1 className="mt-4 font-display text-2xl font-bold leading-tight tracking-tight text-slate-50 sm:text-4xl">
            {project.title}
          </h1>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/50 hover:text-cyan-200"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>View on GitHub</span>
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_24px_-6px_rgba(34,211,238,0.65)] transition hover:bg-cyan-300"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Open Live App</span>
              </a>
            )}
          </div>
        </Reveal>

        {/* Hero screenshot placeholder */}
        <Reveal delay={0.08} className="mt-8">
          <div className="glass-card overflow-hidden rounded-2xl">
            <div className="relative aspect-[16/9] w-full bg-gradient-to-br from-slate-900 via-[#0a1324] to-cyan-950/35">
              {project.screenshot ? (
                <img
                  src={project.screenshot}
                  alt={project.screenshotAlt}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                    <ImageIcon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <p className="font-display text-base font-semibold text-slate-200">
                    {project.screenshotLabel}
                  </p>
                  <p className="max-w-md text-xs text-slate-400">
                    Drop a screenshot into <code className="text-cyan-300">public/images/</code> and
                    set the <code className="text-cyan-300">screenshot</code> field in{' '}
                    <code className="text-cyan-300">src/data.ts</code> to display it here.
                  </p>
                </div>
              )}
            </div>
          </div>
        </Reveal>

        {/* Problem & What I built */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Reveal delay={0.1}>
            <section className="glass-card h-full rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <AlertCircle className="h-5 w-5 text-cyan-300" aria-hidden="true" />
                <h2 className="font-display text-lg font-semibold text-slate-100">Problem</h2>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
                {project.problem}
              </p>
            </section>
          </Reveal>

          <Reveal delay={0.14}>
            <section className="glass-card h-full rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <Wrench className="h-5 w-5 text-cyan-300" aria-hidden="true" />
                <h2 className="font-display text-lg font-semibold text-slate-100">
                  What I Built
                </h2>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
                {project.whatIBuilt}
              </p>
            </section>
          </Reveal>
        </div>

        {/* Tech stack */}
        <Reveal delay={0.16} className="mt-6">
          <section className="glass-card rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <Layers className="h-5 w-5 text-cyan-300" aria-hidden="true" />
              <h2 className="font-display text-lg font-semibold text-slate-100">Tech Stack</h2>
            </div>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-xs font-medium text-cyan-200 sm:text-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Key features */}
        <Reveal delay={0.18} className="mt-6">
          <section className="glass-card rounded-2xl p-6 sm:p-7">
            <h2 className="font-display text-lg font-semibold text-slate-100">Key Features</h2>
            <ul className="mt-4 space-y-3">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm text-slate-300 sm:text-base">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        {/* Previous / Next navigation */}
        <nav
          aria-label="Project navigation"
          className="mt-10 grid gap-4 border-t border-slate-800/80 pt-8 sm:grid-cols-2"
        >
          <Link
            to={`/projects/${prevProject.slug}`}
            className="glass-card group flex flex-col rounded-2xl p-5 transition-all hover:border-cyan-400/45"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-slate-400">
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              Previous Project
            </span>
            <span className="mt-1.5 font-display text-base font-semibold text-slate-100 group-hover:text-cyan-200">
              {prevProject.shortTitle}
            </span>
          </Link>

          <Link
            to={`/projects/${nextProject.slug}`}
            className="glass-card group flex flex-col rounded-2xl p-5 text-left transition-all hover:border-cyan-400/45 sm:items-end sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-slate-400">
              Next Project
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
            <span className="mt-1.5 font-display text-base font-semibold text-slate-100 group-hover:text-cyan-200">
              {nextProject.shortTitle}
            </span>
          </Link>
        </nav>
      </article>
    </PageTransition>
  );
}

import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Download,
  FolderGit2,
  Mail,
  MapPin,
  Sparkles,
  User,
} from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { useCountUp } from '../hooks/useCountUp';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useTypingEffect } from '../hooks/useTypingEffect';
import { profile, stats, teasers, type StatItem, type TeaserItem } from '../data';

function StatCard({ item }: { item: StatItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const count = useCountUp(item.value, inView);

  return (
    <div
      ref={ref}
      className="glass-card group relative overflow-hidden rounded-2xl p-5 text-center transition-all duration-300 hover:border-cyan-400/40 hover:shadow-[0_0_28px_-10px_rgba(34,211,238,0.45)] sm:p-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <p className="font-display text-3xl font-bold tracking-tight text-cyan-300 tabular-nums sm:text-4xl">
        {count}
        {item.suffix ?? ''}
      </p>
      <p className="mt-1.5 text-xs font-medium uppercase tracking-wider text-slate-400 sm:text-sm">
        {item.label}
      </p>
    </div>
  );
}

function TeaserIcon({ icon }: { icon: TeaserItem['icon'] }) {
  const base = 'h-5 w-5 text-cyan-300';
  switch (icon) {
    case 'user':
      return <User className={base} aria-hidden="true" />;
    case 'folder':
      return <FolderGit2 className={base} aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className={base} aria-hidden="true" />;
  }
}

export default function Home() {
  useDocumentMeta({
    title: 'Home',
    description: profile.tagline,
  });

  const typedRole = useTypingEffect({ words: profile.roles });

  return (
    <PageTransition>
      {/* Hero section */}
      <section className="relative flex min-h-[72vh] flex-col justify-center py-8 sm:py-14">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12">
          <div className="order-2 max-w-3xl lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-medium text-cyan-200 backdrop-blur-md"
            >
              <MapPin className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
              <span>{profile.location}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-display text-3xl font-bold leading-[1.08] tracking-tight text-slate-50 sm:text-5xl lg:text-[3.4rem]"
            >
              <span className="bg-gradient-to-r from-slate-50 via-slate-100 to-cyan-200 bg-clip-text text-transparent">
                {profile.fullName}
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 flex min-h-[2.25rem] items-center gap-2 font-display text-lg font-semibold text-cyan-300 sm:text-2xl"
            >
              <Sparkles className="h-5 w-5 shrink-0 text-cyan-400" aria-hidden="true" />
              <span aria-live="polite" aria-atomic="true">
                {typedRole}
              </span>
              <motion.span
                aria-hidden="true"
                animate={{ opacity: [1, 1, 0, 0] }}
                transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
                className="inline-block h-6 w-[2.5px] rounded-full bg-cyan-400 sm:h-7"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_24px_-4px_rgba(34,211,238,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan-300 hover:shadow-[0_0_32px_-2px_rgba(34,211,238,0.8)]"
              >
                <span>View Projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-200 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-300 hover:bg-cyan-400/20"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-5 py-3 text-sm font-semibold text-slate-200 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-500 hover:text-slate-50"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact Me</span>
              </Link>
            </motion.div>
          </div>

          {/* Profile portrait beside name */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 mx-auto shrink-0 lg:order-2 lg:mx-0"
          >
            <div className="relative h-48 w-48 sm:h-60 sm:w-60 lg:h-72 lg:w-72">
              {/* Soft neon ambient aura */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-full bg-cyan-400/20 blur-2xl"
              />
              {/* Subtle outer tech ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-full border border-cyan-400/25"
              />
              {/* Profile photo */}
              <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-cyan-400/60 bg-slate-900/80 p-1 shadow-[0_0_40px_-8px_rgba(34,211,238,0.55)]">
                <img
                  src={profile.profileImage}
                  alt={profile.profileImageAlt}
                  width={288}
                  height={288}
                  decoding="async"
                  fetchPriority="high"
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats strip */}
      <section aria-label="Portfolio highlights" className="py-6 sm:py-10">
        <StaggerGroup className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((item) => (
            <StaggerItem key={item.label}>
              <StatCard item={item} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Teaser cards */}
      <section aria-labelledby="explore-heading" className="py-12 sm:py-16">
        <Reveal>
          <SectionHeading
            id="explore-heading"
            eyebrow="Explore"
            title="Get to know my work"
            description="Jump straight into my academic background, shipped projects, or internships and leadership roles."
          />
        </Reveal>

        <StaggerGroup className="mt-8 grid gap-5 md:grid-cols-3">
          {teasers.map((teaser) => (
            <StaggerItem key={teaser.href}>
              <Link
                to={teaser.href}
                className="glass-card group flex h-full flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/45 hover:shadow-[0_0_32px_-12px_rgba(34,211,238,0.45)]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 transition-transform duration-300 group-hover:scale-105">
                  <TeaserIcon icon={teaser.icon} />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-slate-100 transition-colors group-hover:text-cyan-200">
                  {teaser.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
                  {teaser.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300">
                  <span>{teaser.ctaLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>
    </PageTransition>
  );
}

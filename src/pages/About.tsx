import { motion } from 'framer-motion';
import {
  Award,
  Code2,
  Cpu,
  Flag,
  Globe,
  GraduationCap,
  Languages,
  MapPin,
} from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { education, profile, skillGroups } from '../data';

function SkillCategoryIcon({ category }: { category: string }) {
  const iconClass = 'h-5 w-5 text-cyan-300';
  if (category.toLowerCase().includes('web')) {
    return <Globe className={iconClass} aria-hidden="true" />;
  }
  if (category.toLowerCase().includes('ai') || category.toLowerCase().includes('quantum')) {
    return <Cpu className={iconClass} aria-hidden="true" />;
  }
  return <Code2 className={iconClass} aria-hidden="true" />;
}

export default function About() {
  useDocumentMeta({
    title: 'About',
    description: profile.summary,
  });

  return (
    <PageTransition>
      {/* Page header & summary */}
      <section className="py-4 sm:py-8">
        <Reveal>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            About Me
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl">
            {profile.displayName}
          </h1>
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {/* Professional summary */}
          <Reveal className="lg:col-span-2" delay={0.08}>
            <div className="glass-card h-full rounded-2xl p-6 sm:p-8">
              <h2 className="font-display text-lg font-semibold text-slate-100">
                Professional Summary
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
                {profile.summary}
              </p>
            </div>
          </Reveal>

          {/* Personal details */}
          <Reveal delay={0.14}>
            <div className="glass-card flex h-full flex-col justify-between gap-5 rounded-2xl p-6 sm:p-7">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10">
                    <MapPin className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-slate-100">
                      {profile.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10">
                    <Flag className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                      Nationality
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-slate-100">
                      {profile.nationality}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10">
                    <Languages className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                      Languages Spoken
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {profile.languages.map((lang) => (
                        <span
                          key={lang.name}
                          className="inline-flex items-center rounded-full border border-slate-700/80 bg-slate-900/70 px-2.5 py-1 text-xs font-medium text-slate-200"
                        >
                          {lang.name}
                          {lang.level && (
                            <span className="ml-1 text-cyan-300">({lang.level})</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Education timeline */}
      <section aria-labelledby="education-heading" className="py-12 sm:py-16">
        <Reveal>
          <SectionHeading
            id="education-heading"
            eyebrow="Education"
            title="Academic Journey"
            description="Foundational coursework in computer science, data science, mathematics, and engineering."
          />
        </Reveal>

        <div className="relative mt-8 space-y-6 before:absolute before:left-[15px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-gradient-to-b before:from-cyan-400/70 before:via-cyan-400/30 before:to-transparent sm:before:left-[19px]">
          {education.map((edu, index) => (
            <Reveal key={edu.degree} delay={index * 0.08}>
              <article className="relative pl-11 sm:pl-14">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/50 bg-[#07090f] shadow-[0_0_16px_-2px_rgba(34,211,238,0.5)] sm:h-10 sm:w-10"
                >
                  <GraduationCap className="h-4 w-4 text-cyan-300 sm:h-5 sm:w-5" />
                </span>

                <div className="glass-card rounded-2xl p-5 transition-all duration-300 hover:border-cyan-400/40 sm:p-6">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-slate-100 sm:text-xl">
                        {edu.degree}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-cyan-300">
                        {edu.institution}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400 sm:text-sm">
                        {edu.location}
                      </p>
                    </div>
                    <span className="inline-flex w-fit items-center rounded-full border border-slate-700/80 bg-slate-900/70 px-3 py-1 text-xs font-medium text-slate-300 tabular-nums">
                      {edu.period}
                    </span>
                  </div>

                  {(edu.highlight || edu.score) && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {edu.highlight && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200">
                          <Award className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                          {edu.highlight}
                        </span>
                      )}
                      {edu.score && (
                        <span className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-200">
                          {edu.score}
                        </span>
                      )}
                    </div>
                  )}

                  <div className="mt-4 border-t border-slate-800/70 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {edu.courseworkLabel}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="rounded-lg border border-slate-700/70 bg-slate-900/60 px-2.5 py-1 text-xs text-slate-300"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Skills section (grouped chips, NO percentage bars) */}
      <section aria-labelledby="skills-heading" className="py-10 sm:py-14">
        <Reveal>
          <SectionHeading
            id="skills-heading"
            eyebrow="Technical Skills"
            title="Tools & Technologies"
            description="Grouped by domain across programming, web engineering, AI/ML, and emerging quantum exploration."
          />
        </Reveal>

        <StaggerGroup className="mt-8 grid gap-5 md:grid-cols-3">
          {skillGroups.map((group) => (
            <StaggerItem key={group.category}>
              <div className="glass-card flex h-full flex-col rounded-2xl p-6 transition-colors duration-300 hover:border-cyan-400/35">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10">
                    <SkillCategoryIcon category={group.category} />
                  </div>
                  <h3 className="font-display text-base font-semibold text-slate-100">
                    {group.category}
                  </h3>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ y: -3, scale: 1.03 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                      className="cursor-default rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-200 sm:text-sm"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>
    </PageTransition>
  );
}

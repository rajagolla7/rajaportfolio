import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Award, Briefcase, Calendar, FlaskConical, MapPin, Megaphone } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { Reveal } from '../components/Reveal';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { experienceGroups, type ExperienceGroup } from '../data';

function GroupIcon({ id }: { id: ExperienceGroup['id'] }) {
  const iconClass = 'h-4 w-4 text-cyan-300 sm:h-5 sm:w-5';
  if (id === 'research-innovation') {
    return <FlaskConical className={iconClass} aria-hidden="true" />;
  }
  if (id === 'positions-of-responsibility') {
    return <Megaphone className={iconClass} aria-hidden="true" />;
  }
  return <Briefcase className={iconClass} aria-hidden="true" />;
}

export default function Experience() {
  useDocumentMeta({
    title: 'Experience',
    description:
      'Virtual internships, QAIC Network research participation, and ambassador leadership roles.',
  });

  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 80%'],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <PageTransition>
      <section className="py-4 sm:py-8">
        <Reveal>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Journey
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl">
            Experience
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Internships, quantum-AI research participation, and student leadership positions.
          </p>
        </Reveal>

        <div ref={timelineRef} className="relative mt-10 pl-8 sm:pl-12">
          {/* Background guide line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[15px] top-2 w-[2px] rounded-full bg-slate-800/90 sm:left-[19px]"
          />
          {/* Scroll-drawing neon line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute bottom-2 left-[15px] top-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-cyan-300 via-cyan-400 to-cyan-500 shadow-[0_0_12px_rgba(34,211,238,0.6)] sm:left-[19px]"
          />

          <div className="space-y-12">
            {experienceGroups.map((group) => (
              <section key={group.id} aria-labelledby={`exp-group-${group.id}`}>
                <Reveal>
                  <div className="relative mb-5 flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="absolute -left-8 flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/50 bg-[#07090f] shadow-[0_0_16px_-2px_rgba(34,211,238,0.5)] sm:-left-12 sm:h-10 sm:w-10"
                    >
                      <GroupIcon id={group.id} />
                    </span>
                    <h2
                      id={`exp-group-${group.id}`}
                      className="font-display text-xl font-bold text-cyan-200 sm:text-2xl"
                    >
                      {group.title}
                    </h2>
                  </div>
                </Reveal>

                <div className="space-y-5">
                  {group.items.map((item, idx) => (
                    <Reveal key={`${item.organization}-${item.role}`} delay={idx * 0.08}>
                      <article className="glass-card relative rounded-2xl p-5 transition-all duration-300 hover:border-cyan-400/40 sm:p-6">
                        {/* Subtle connector dot on timeline line */}
                        <span
                          aria-hidden="true"
                          className="absolute -left-[21px] top-7 h-2.5 w-2.5 rounded-full border border-cyan-300 bg-[#07090f] shadow-[0_0_8px_rgba(34,211,238,0.8)] sm:-left-[33px]"
                        />

                        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <h3 className="font-display text-lg font-semibold text-slate-100 sm:text-xl">
                              {item.role}
                            </h3>
                            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                              <span className="font-medium text-cyan-300">
                                {item.organization}
                              </span>
                              {item.location && (
                                <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                                  {item.location}
                                </span>
                              )}
                            </div>
                          </div>

                          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/70 px-3 py-1 text-xs font-medium text-slate-300 tabular-nums">
                            <Calendar className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                            {item.period}
                          </span>
                        </div>

                        {item.badge && (
                          <div className="mt-3">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200">
                              <Award className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                              {item.badge}
                            </span>
                          </div>
                        )}

                        <ul className="mt-4 space-y-2 border-t border-slate-800/70 pt-4 text-sm leading-relaxed text-slate-300">
                          {item.highlights.map((point) => (
                            <li key={point} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

import { motion } from 'framer-motion';
import { Award, Calendar, ExternalLink, ShieldCheck } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { certifications } from '../data';

export default function Certifications() {
  useDocumentMeta({
    title: 'Certifications',
    description:
      'Verified technical certifications from Salesforce and Infosys earned by Golla Raja Venkata Satya Sai Nadh.',
  });

  return (
    <PageTransition>
      <section className="py-4 sm:py-8">
        <Reveal>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Credentials
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl">
            Certifications
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Industry-recognized certifications in Agentic AI, Java, Python, and C programming.
          </p>
        </Reveal>

        <StaggerGroup className="mt-10 grid gap-5 sm:grid-cols-2">
          {certifications.map((cert) => (
            <StaggerItem key={cert.title}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                className="glass-card group flex h-full flex-col rounded-2xl p-6 transition-colors duration-300 hover:border-cyan-400/45 hover:shadow-[0_0_32px_-12px_rgba(34,211,238,0.45)] sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-400/10 text-cyan-300 shadow-[0_0_20px_-8px_rgba(34,211,238,0.6)] transition-transform duration-300 group-hover:scale-105">
                    <Award className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/70 px-3 py-1 text-xs font-medium text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                    {cert.date}
                  </span>
                </div>

                <h2 className="mt-5 font-display text-lg font-bold text-slate-100 transition-colors group-hover:text-cyan-200 sm:text-xl">
                  {cert.title}
                </h2>

                <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300">
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{cert.issuer}</span>
                </p>

                <div className="mt-auto pt-5">
                  {cert.certificateUrl ? (
                    <a
                      href={cert.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-400/10 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition hover:border-cyan-300 hover:bg-cyan-400/20"
                    >
                      <span>View Certificate</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                      Certificate link can be added in src/data.ts
                    </span>
                  )}
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>
    </PageTransition>
  );
}

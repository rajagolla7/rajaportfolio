import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Compass } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function NotFound() {
  useDocumentMeta({
    title: 'Page Not Found',
    description: 'The requested page could not be found.',
  });

  return (
    <PageTransition>
      <section className="glass-card mx-auto my-16 max-w-lg rounded-2xl p-10 text-center">
        <motion.div
          animate={{ rotate: [0, 12, -10, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/35 bg-cyan-400/10 text-cyan-300 shadow-[0_0_28px_-6px_rgba(34,211,238,0.55)]"
        >
          <Compass className="h-8 w-8" aria-hidden="true" />
        </motion.div>

        <p className="mt-6 font-display text-6xl font-bold tracking-tight text-cyan-400 text-glow sm:text-7xl">
          404
        </p>
        <h1 className="mt-2 font-display text-2xl font-bold text-slate-100">
          Page not found
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Looks like this route drifted out of orbit. Let&apos;s get you back to the portfolio.
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_24px_-6px_rgba(34,211,238,0.65)] transition hover:-translate-y-0.5 hover:bg-cyan-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </section>
    </PageTransition>
  );
}

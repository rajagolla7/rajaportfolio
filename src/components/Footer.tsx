import { Link } from 'react-router-dom';
import { navItems, profile, socialLinks } from '../data';
import { SocialIcon } from './SocialIcon';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-20 border-t border-slate-800/80 bg-[#07090f]/75 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3 md:items-start">
          {/* Identity */}
          <div className="space-y-2.5">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 font-display text-base font-semibold text-slate-100 transition hover:text-cyan-300"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-md border border-cyan-400/40 bg-cyan-400/10 text-xs font-bold text-cyan-300">
                {profile.monogram}
              </span>
              <span>{profile.shortName}</span>
            </Link>
            <p className="max-w-xs text-xs leading-relaxed text-slate-400">
              {profile.displayName} — {profile.location}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h2 className="mb-3 font-display text-xs font-semibold uppercase tracking-widest text-slate-300">
              Quick Links
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social links */}
          <div className="md:justify-self-end">
            <h2 className="mb-3 font-display text-xs font-semibold uppercase tracking-widest text-slate-300">
              Connect
            </h2>
            <div className="flex items-center gap-2.5">
              {socialLinks.map((social) => {
                const isExternal = social.href.startsWith('http');
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={social.label}
                    title={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/70 bg-slate-900/60 text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-300 hover:shadow-[0_0_16px_-4px_rgba(34,211,238,0.55)]"
                  >
                    <SocialIcon name={social.icon} className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-800/70 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {year} {profile.displayName}. All rights reserved.
          </p>
          <p className="text-slate-400">{profile.footerCredit}</p>
        </div>
      </div>
    </footer>
  );
}

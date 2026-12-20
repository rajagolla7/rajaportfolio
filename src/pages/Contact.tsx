import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { profile } from '../data';

type CopyField = 'email' | 'phone' | null;

export default function Contact() {
  useDocumentMeta({
    title: 'Contact',
    description: `Get in touch with ${profile.displayName} in ${profile.location}.`,
  });

  const [copied, setCopied] = useState<CopyField>(null);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState(false);

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(field);
      window.setTimeout(() => {
        setCopied((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API unavailable — user can still select or click the link
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const finalSubject = subject.trim() || `Portfolio Inquiry from ${name.trim() || 'Visitor'}`;
    const bodyLines = [
      message.trim(),
      '',
      '---',
      `From: ${name.trim() || 'Portfolio Visitor'}`,
      senderEmail.trim() ? `Reply-to: ${senderEmail.trim()}` : '',
    ].filter(Boolean);

    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
      finalSubject,
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

    window.location.href = mailtoUrl;
    setFormNotice(true);
  };

  return (
    <PageTransition>
      <section className="py-4 sm:py-8">
        <Reveal>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Get In Touch
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl">
            Contact
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Open to internships, AI/full-stack collaborations, and technical discussions. Reach out
            directly or send a message using the form below.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-5">
          {/* Contact cards */}
          <div className="space-y-4 lg:col-span-2">
            <StaggerGroup className="space-y-4">
              {/* Location */}
              <StaggerItem>
                <div className="glass-card flex items-start gap-4 rounded-2xl p-5 transition hover:border-cyan-400/40">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Location
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-100">{profile.location}</p>
                  </div>
                </div>
              </StaggerItem>

              {/* Email with copy */}
              <StaggerItem>
                <div className="glass-card flex items-center justify-between gap-3 rounded-2xl p-5 transition hover:border-cyan-400/40">
                  <div className="flex min-w-0 items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Email
                      </p>
                      <a
                        href={profile.emailHref}
                        className="mt-1 block truncate text-sm font-medium text-slate-100 transition hover:text-cyan-300"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleCopy('email', profile.email)}
                    aria-label="Copy email address"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/70 text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
                  >
                    {copied === 'email' ? (
                      <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </StaggerItem>

              {/* Phone with copy */}
              <StaggerItem>
                <div className="glass-card flex items-center justify-between gap-3 rounded-2xl p-5 transition hover:border-cyan-400/40">
                  <div className="flex min-w-0 items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Phone
                      </p>
                      <a
                        href={profile.phoneHref}
                        className="mt-1 block truncate text-sm font-medium text-slate-100 transition hover:text-cyan-300"
                      >
                        {profile.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleCopy('phone', profile.phone)}
                    aria-label="Copy phone number"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/70 text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
                  >
                    {copied === 'phone' ? (
                      <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </StaggerItem>

              {/* Social links */}
              <StaggerItem>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-card group flex items-center justify-between rounded-2xl p-4 transition hover:border-cyan-400/45"
                  >
                    <span className="inline-flex items-center gap-2.5 text-sm font-medium text-slate-100 group-hover:text-cyan-200">
                      <Linkedin className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                      LinkedIn
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-500 group-hover:text-cyan-300" aria-hidden="true" />
                  </a>

                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-card group flex items-center justify-between rounded-2xl p-4 transition hover:border-cyan-400/45"
                  >
                    <span className="inline-flex items-center gap-2.5 text-sm font-medium text-slate-100 group-hover:text-cyan-200">
                      <Github className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                      GitHub
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-500 group-hover:text-cyan-300" aria-hidden="true" />
                  </a>
                </div>
              </StaggerItem>

              {/* Download Resume */}
              <StaggerItem>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/45 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-200 transition hover:border-cyan-300 hover:bg-cyan-400/20"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </StaggerItem>
            </StaggerGroup>
          </div>

          {/* Mailto contact form */}
          <Reveal delay={0.1} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="glass-card space-y-5 rounded-2xl p-6 sm:p-8"
            >
              <div>
                <h2 className="font-display text-xl font-bold text-slate-100">
                  Send a Message
                </h2>
                <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                  Opens your default email client with the subject and message pre-filled. No
                  backend required.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Sharma"
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-900/75 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition focus:border-cyan-400/70 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Your Email (optional)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-900/75 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition focus:border-cyan-400/70 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship opportunity / Project collaboration"
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-900/75 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition focus:border-cyan-400/70 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi Raja, I'd love to connect about..."
                  className="w-full resize-y rounded-xl border border-slate-700/80 bg-slate-900/75 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition focus:border-cyan-400/70 focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_24px_-6px_rgba(34,211,238,0.65)] transition hover:-translate-y-0.5 hover:bg-cyan-300"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Open Mail App</span>
                </button>

                {formNotice && (
                  <p role="status" className="text-xs text-cyan-300">
                    Mail draft prepared! If nothing opened, email {profile.email} directly.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}

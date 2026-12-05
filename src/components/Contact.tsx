'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mail, ArrowUpRight, CheckCircle2, Copy, Check } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { profile } from '@/data/portfolio';

function GitHubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.668 1.0745-1.3364 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.6306.9208 19.8436.6165 19.081.321 18.2083.1202 16.9312.0645 15.6544.0083 15.2437-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077" />
    </svg>
  );
}

const socials = [
  {
    icon: Mail,
    label: 'Email Langsung',
    value: profile.email,
    href: `mailto:${profile.email}`,
    badgeBg: 'bg-[#BEF264] text-[#18181B]',
  },
  {
    icon: GitHubIcon,
    label: 'GitHub Profile',
    value: profile.githubHandle,
    href: profile.githubUrl,
    badgeBg: 'bg-[#18181B] text-white',
  },
  {
    icon: InstagramIcon,
    label: 'Instagram',
    value: profile.instagramHandle,
    href: profile.instagramUrl,
    badgeBg: 'bg-[#FB7185] text-white',
  },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = profile.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2600);
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 bg-[#FAF9F6] scrapbook-dots overflow-hidden"
    >
      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 left-6 z-50 flex items-center gap-2.5 rounded-2xl border-2 border-[#18181B] bg-[#BEF264] px-4 py-3 text-xs font-black text-[#18181B] shadow-[4px_4px_0px_#18181B]"
          >
            <Check size={16} />
            <span>Email disalin: {profile.email}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#18181B] bg-[#BEF264] px-3.5 py-1 font-mono text-xs font-black uppercase tracking-wider text-[#18181B] shadow-[2px_2px_0px_#18181B]"
          >
            <span>ISSUE 04 • LET&apos;S CONNECT</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#18181B]"
          >
            Have a Project in Mind?{' '}
            <span className="relative inline-block px-1.5">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-1 h-4 bg-[#D9F99D] -z-10 -rotate-1"
              />
              Let&apos;s Connect!
            </span>
          </motion.h2>

          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-zinc-600">
            Terbuka untuk kolaborasi proyek perangkat lunak, freelance, maupun peluang
            magang (internship).
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-7 relative rounded-3xl border-2 border-[#18181B] bg-white p-6 sm:p-9 shadow-[7px_7px_0px_#18181B]"
          >
            <div
              aria-hidden="true"
              className="absolute -top-3 left-8 h-5 w-24 -rotate-1 border border-[#18181B]/40 bg-[#FB7185]/85"
            />

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-mono text-xs font-bold uppercase tracking-wider text-[#18181B] mb-2"
                  >
                    Nama Anda
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder="Contoh: Budi Santoso"
                    className="w-full rounded-xl border-2 border-[#18181B] bg-[#FAF9F6] px-4 py-3 text-sm font-medium text-[#18181B] placeholder:text-zinc-400 focus:bg-white focus:border-[#2563EB] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block font-mono text-xs font-bold uppercase tracking-wider text-[#18181B] mb-2"
                  >
                    Alamat Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="nama@email.com"
                    className="w-full rounded-xl border-2 border-[#18181B] bg-[#FAF9F6] px-4 py-3 text-sm font-medium text-[#18181B] placeholder:text-zinc-400 focus:bg-white focus:border-[#2563EB] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block font-mono text-xs font-bold uppercase tracking-wider text-[#18181B] mb-2"
                >
                  Topik / Subjek
                </label>
                <input
                  id="subject"
                  type="text"
                  placeholder="Contoh: Diskusi Proyek Front-End / Kolaborasi"
                  className="w-full rounded-xl border-2 border-[#18181B] bg-[#FAF9F6] px-4 py-3 text-sm font-medium text-[#18181B] placeholder:text-zinc-400 focus:bg-white focus:border-[#2563EB] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block font-mono text-xs font-bold uppercase tracking-wider text-[#18181B] mb-2"
                >
                  Pesan Anda
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  placeholder="Ceritakan detail ide atau pertanyaan Anda..."
                  className="w-full rounded-xl border-2 border-[#18181B] bg-[#FAF9F6] px-4 py-3 text-sm font-medium text-[#18181B] placeholder:text-zinc-400 focus:bg-white focus:border-[#2563EB] focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitted}
                className="group inline-flex items-center gap-3 rounded-2xl border-2 border-[#18181B] bg-[#2563EB] hover:bg-[#1D4ED8] text-white pl-6 pr-2.5 py-2.5 text-sm font-extrabold shadow-[4px_4px_0px_#18181B] transition-all hover:-translate-y-0.5 active:translate-y-0.5 disabled:opacity-75 cursor-pointer"
              >
                <span>
                  {submitted ? 'Pesan Berhasil Terkirim!' : 'Kirim Pesan Sekarang'}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border-[1.5px] border-[#18181B] bg-[#BEF264] text-[#18181B] transition-transform group-hover:translate-x-0.5">
                  {submitted ? <CheckCircle2 size={16} /> : <Send size={15} />}
                </span>
              </button>
            </form>
          </motion.div>

          {/* Status & Interactive Contact Stickers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="rounded-3xl border-2 border-[#18181B] bg-[#2563EB] p-7 text-white shadow-[6px_6px_0px_#18181B]">
              <span className="inline-block rounded-full border-[1.5px] border-[#18181B] bg-[#BEF264] px-3 py-1 font-mono text-[11px] font-black text-[#18181B] uppercase tracking-wider">
                Status Saat Ini • {profile.availability}
              </span>
              <h3 className="mt-4 text-2xl font-black text-white">
                {profile.availabilityDetail}
              </h3>
              <p className="mt-2 text-sm text-blue-100 leading-relaxed">
                Sedang aktif mencari kesempatan magang industri, project freelance web
                development, atau kerja sama tim.
              </p>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-5 inline-flex items-center gap-2 rounded-xl border-2 border-[#18181B] bg-[#FAF9F6] hover:bg-[#D9F99D] px-4 py-2 text-xs font-black text-[#18181B] shadow-[3px_3px_0px_#18181B] transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                <span>{copied ? 'Email Tersalin!' : `Salin: ${profile.email}`}</span>
              </button>
            </div>

            <div className="space-y-3 pt-1">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border-2 border-[#18181B] bg-white hover:bg-[#D9F99D] p-4 shadow-[4px_4px_0px_#18181B] transition-all hover:-translate-y-0.5"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-[#18181B] ${social.badgeBg}`}
                      >
                        <Icon size={20} />
                      </div>
                      <div className="min-w-0">
                        <span className="block font-mono text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
                          {social.label}
                        </span>
                        <span className="block truncate text-sm font-black text-[#18181B]">
                          {social.value}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="shrink-0 text-[#18181B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

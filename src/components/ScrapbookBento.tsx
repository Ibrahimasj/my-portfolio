'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import {
  Copy,
  Check,
  ArrowUpRight,
  GraduationCap,
  Calendar,
  MapPin,
  Layers,
  Sparkles,
} from 'lucide-react';
import {
  skills,
  educations,
  profile,
  type SkillItem,
} from '@/data/portfolio';

const stickerThemes: Record<SkillItem['stickerStyle'], string> = {
  cobalt: 'bg-[#2563EB] text-white',
  lime: 'bg-[#BEF264] text-[#18181B]',
  coral: 'bg-[#FB7185] text-white',
  tangerine: 'bg-[#F97316] text-white',
  paper: 'bg-white text-[#18181B]',
};

const skillCategories = ['All', 'Frontend', 'Backend', 'Database', 'Tools & Design'] as const;

function GitHubGlyph({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function InstagramGlyph({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.668 1.0745-1.3364 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.6306.9208 19.8436.6165 19.081.321 18.2083.1202 16.9312.0645 15.6544.0083 15.2437-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077" />
    </svg>
  );
}

export default function ScrapbookBento() {
  const [selectedSkillCat, setSelectedSkillCat] =
    useState<(typeof skillCategories)[number]>('All');
  const [copiedToast, setCopiedToast] = useState(false);

  const filteredSkills =
    selectedSkillCat === 'All'
      ? skills
      : skills.filter((s) => s.category === selectedSkillCat);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      // Fallback if clipboard API is restricted
      const textarea = document.createElement('textarea');
      textarea.value = profile.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedToast(true);
    window.setTimeout(() => setCopiedToast(false), 2600);
  };

  return (
    <section
      id="scrapbook"
      className="relative py-20 sm:py-28 bg-[#FAF9F6] scrapbook-dots overflow-hidden"
    >
      {/* Floating Copy Email Toast Notification */}
      <AnimatePresence>
        {copiedToast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border-2 border-[#18181B] bg-[#BEF264] px-4 py-3 text-[#18181B] shadow-[5px_5px_0px_#18181B]"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border-[1.5px] border-[#18181B] bg-[#18181B] text-[#BEF264]">
              <Check size={15} strokeWidth={3} />
            </span>
            <div>
              <p className="text-xs font-black uppercase tracking-wider">
                Email Disalin!
              </p>
              <p className="font-mono text-xs font-semibold text-zinc-800">
                {profile.email}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#18181B] bg-[#FB7185] px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-[2px_2px_0px_#18181B]">
              <Layers size={13} />
              <span>SCRAPBOOK BENTO • ISSUE 02</span>
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#18181B]">
              Stack, Education &amp;{' '}
              <span className="relative inline-block px-1.5">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 h-4 bg-[#BEF264] -z-10 rotate-1"
                />
                Quick Contacts
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-zinc-600">
            Ringkasan tech stack, riwayat pendidikan, serta tombol stiker kontak
            cepat dalam satu papan kolase interaktif.
          </p>
        </div>

        {/* 3-Column Bento Scrapbook Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* COLUMN 1: Tech Stack & Tools Stickers (#skills) */}
          <motion.div
            id="skills"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-4 relative rounded-3xl border-2 border-[#18181B] bg-white p-6 shadow-[6px_6px_0px_#18181B]"
          >
            {/* Washi tape top */}
            <div
              aria-hidden="true"
              className="absolute -top-3 left-6 h-5 w-20 -rotate-2 border border-[#18181B]/40 bg-[#BEF264]/90"
            />

            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                  01 / TOOLKIT
                </span>
                <h3 className="text-2xl font-black text-[#18181B]">
                  Tech Stack Stickers
                </h3>
              </div>
              <span className="rounded-xl border-[1.5px] border-[#18181B] bg-[#D9F99D] px-2.5 py-1 font-mono text-xs font-black text-[#18181B]">
                {skills.length}
              </span>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-zinc-600">
              Arahkan kursor ke stiker untuk meluruskan dan melihat detail kategori.
            </p>

            {/* Category Filter Pills */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {skillCategories.map((cat) => {
                const active = selectedSkillCat === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedSkillCat(cat)}
                    className={`rounded-lg border-[1.5px] border-[#18181B] px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#18181B] text-[#BEF264]'
                        : 'bg-[#FAF9F6] text-zinc-700 hover:bg-[#D9F99D]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Die-cut Sticker Cloud */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {filteredSkills.map((skill) => (
                <motion.div
                  key={skill.name}
                  initial={{ rotate: skill.tilt }}
                  animate={{ rotate: skill.tilt }}
                  whileHover={{
                    rotate: 0,
                    scale: 1.07,
                    y: -3,
                  }}
                  transition={{ type: 'spring', stiffness: 360, damping: 18 }}
                  className={`inline-flex items-center gap-2 rounded-xl border-[1.75px] border-[#18181B] px-3.5 py-2 text-xs sm:text-sm font-extrabold shadow-[3px_3px_0px_#18181B] select-none will-change-transform ${
                    stickerThemes[skill.stickerStyle]
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
                  <span>{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* COLUMN 2: Education Vertical Timeline (#education) */}
          <motion.div
            id="education"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5 relative rounded-3xl border-2 border-[#18181B] bg-white p-6 shadow-[6px_6px_0px_#18181B]"
          >
            {/* Washi tape top */}
            <div
              aria-hidden="true"
              className="absolute -top-3 right-8 h-5 w-20 rotate-2 border border-[#18181B]/40 bg-[#FB7185]/85"
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                  02 / EDUCATION
                </span>
                <h3 className="text-2xl font-black text-[#18181B]">
                  Education Timeline
                </h3>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-xl border-[1.5px] border-[#18181B] bg-[#BEF264] px-3 py-1 font-mono text-[11px] font-black text-[#18181B]">
                <GraduationCap size={13} />
                <span>SMA &amp; Kuliah</span>
              </span>
            </div>

            {/* Clean Vertical Timeline */}
            <div className="relative mt-6 space-y-5 pl-6 before:absolute before:left-[9px] before:top-2 before:bottom-2 before:w-[2px] before:bg-[#18181B]">
              {educations.map((item) => (
                <div
                  key={item.id}
                  className="relative rounded-2xl border-[1.5px] border-[#18181B] bg-[#FAF9F6] p-4 transition-transform hover:-translate-y-0.5"
                >
                  {/* Timeline Node Dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[22px] top-5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#18181B] ${
                      item.isCurrent ? 'bg-[#BEF264]' : 'bg-white'
                    }`}
                  />

                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5 min-w-0">
                      {item.logo ? (
                        <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg border-[1.5px] border-[#18181B] bg-white p-0.5">
                          <Image
                            src={item.logo}
                            alt={item.organization}
                            fill
                            sizes="36px"
                            className="object-contain p-0.5"
                          />
                        </div>
                      ) : (
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-[1.5px] border-[#18181B] bg-[#2563EB] text-white">
                          <GraduationCap size={16} />
                        </div>
                      )}

                      <div className="min-w-0">
                        <h4 className="text-sm sm:text-base font-black leading-snug text-[#18181B]">
                          {item.title}
                        </h4>
                        <p className="text-xs font-bold text-[#2563EB]">
                          {item.organization}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full border border-[#18181B] px-2 py-0.5 font-mono text-[10px] font-bold ${
                        item.isCurrent
                          ? 'bg-[#BEF264] text-[#18181B]'
                          : 'bg-zinc-200 text-zinc-700'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center gap-3 font-mono text-[11px] font-semibold text-zinc-500">
                    <span className="inline-flex items-center gap-1 text-zinc-700">
                      <Calendar size={12} className="text-[#2563EB]" />
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={12} className="text-[#FB7185]" />
                      {item.location}
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-zinc-700">
                    {item.desc}
                  </p>

                  <ul className="mt-2.5 space-y-1 border-t border-dashed border-[#18181B]/20 pt-2 text-[11px] text-zinc-600">
                    {item.highlights.map((hl, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-2.5 flex flex-wrap gap-1">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#18181B]/30 bg-white px-2 py-0.5 text-[10px] font-bold text-zinc-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* COLUMN 3: Interactive Contact Stickers */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="lg:col-span-3 flex flex-col gap-5"
          >
            {/* Availability Status Card */}
            <div className="rounded-3xl border-2 border-[#18181B] bg-[#2563EB] p-5 text-white shadow-[6px_6px_0px_#18181B]">
              <div className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#18181B] bg-[#BEF264] px-3 py-1 font-mono text-[10px] font-black uppercase text-[#18181B]">
                <Sparkles size={11} />
                <span>{profile.availability}</span>
              </div>
              <h3 className="mt-3 text-xl font-black leading-tight">
                {profile.availabilityDetail}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-blue-100">
                Terbuka untuk kolaborasi proyek perangkat lunak, freelance UI/UX &amp;
                Front-End, maupun peluang magang.
              </p>
            </div>

            {/* Interactive Sticker Contact Actions */}
            <div className="rounded-3xl border-2 border-[#18181B] bg-white p-5 shadow-[6px_6px_0px_#18181B]">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                03 / QUICK CONTACT
              </span>
              <h3 className="mt-0.5 text-lg font-black text-[#18181B]">
                Contact Stickers
              </h3>

              <div className="mt-4 space-y-3">
                {/* Copy Email Interactive Sticker */}
                <motion.button
                  type="button"
                  onClick={handleCopyEmail}
                  whileHover={{ rotate: 0, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  initial={{ rotate: -1 }}
                  className="w-full flex items-center justify-between gap-2 rounded-2xl border-2 border-[#18181B] bg-[#BEF264] px-4 py-3 text-left text-[#18181B] shadow-[3px_3px_0px_#18181B] cursor-pointer will-change-transform"
                >
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] font-black uppercase text-zinc-700">
                      {copiedToast ? 'Tersalin!' : 'Salin Email'}
                    </span>
                    <span className="block truncate text-xs font-extrabold">
                      {profile.email}
                    </span>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-[#18181B] bg-white">
                    {copiedToast ? (
                      <Check size={15} className="text-emerald-600" />
                    ) : (
                      <Copy size={15} />
                    )}
                  </span>
                </motion.button>

                {/* GitHub Sticker Link */}
                <motion.a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ rotate: 0, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  initial={{ rotate: 1.5 }}
                  className="flex items-center justify-between gap-2 rounded-2xl border-2 border-[#18181B] bg-[#FAF9F6] hover:bg-white px-4 py-3 text-[#18181B] shadow-[3px_3px_0px_#18181B] will-change-transform"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-[#18181B] bg-[#18181B] text-white">
                      <GitHubGlyph size={16} />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] font-bold uppercase text-zinc-500">
                        GitHub
                      </span>
                      <span className="block truncate text-xs font-extrabold">
                        {profile.githubHandle}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight size={16} className="shrink-0" />
                </motion.a>

                {/* Instagram Sticker Link */}
                <motion.a
                  href={profile.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ rotate: 0, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  initial={{ rotate: -1.5 }}
                  className="flex items-center justify-between gap-2 rounded-2xl border-2 border-[#18181B] bg-[#FB7185] px-4 py-3 text-white shadow-[3px_3px_0px_#18181B] will-change-transform"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-[#18181B] bg-white text-[#18181B]">
                      <InstagramGlyph size={16} />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] font-bold uppercase text-white/90">
                        Instagram
                      </span>
                      <span className="block truncate text-xs font-extrabold">
                        {profile.instagramHandle}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight size={16} className="shrink-0" />
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

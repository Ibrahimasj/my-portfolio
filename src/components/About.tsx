'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import LanyardIdCard from '@/components/LanyardIdCard';
import { profile } from '@/data/portfolio';

export default function About() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 bg-[#FAF9F6] overflow-hidden"
    >
      {/* Subtle Paper Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 select-none overflow-hidden opacity-[0.04]"
      >
        <span className="text-[120px] sm:text-[200px] font-black uppercase text-[#18181B] tracking-wider">
          ABOUT
        </span>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Interactive Physics Lanyard ID Card */}
          <div className="lg:col-span-5 flex justify-center">
            <LanyardIdCard />
          </div>

          {/* Right Column: Bio, Highlighted Notes, Stats & Signature */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            {/* Issue Badge */}
            <div className="inline-flex self-start items-center gap-2 rounded-full border-[1.5px] border-[#18181B] bg-white px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#2563EB] shadow-[2px_2px_0px_#18181B]">
              <Sparkles size={13} className="text-[#F97316]" />
              <span>ABOUT ME </span>
            </div>

            {/* Headline with Highlighter */}
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#18181B] leading-tight">
              Who is{' '}
              <span className="relative inline-block px-1.5">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 h-4 bg-[#BEF264] -z-10 -rotate-1"
                />
                {profile.shortName}
              </span>{' '}
              Ahsan Suryajati?
            </h2>

            {/* Bio Copy */}
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-zinc-700">
              Saya adalah mahasiswa program studi{' '}
              <strong className="font-bold text-[#18181B]">
                {profile.program}
              </strong>{' '}
              di {profile.institution}. Memiliki dedikasi tinggi pada perancangan antarmuka
              pengguna yang bersih dan interaktif serta pengembangan arsitektur web modern
              yang kokoh dan scalable.
            </p>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-600">
              Berpengalaman dalam pengembangan{' '}
              <span className="rounded-sm bg-[#D9F99D] px-1.5 py-0.5 font-bold text-[#18181B]">
                Front-End (React, Next.js, TypeScript)
              </span>
              , desain sistem UI/UX di Figma, hingga perancangan API dan pemodelan basis
              data relasional.
            </p>

            {/* Scrapbook Stats Row */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {profile.stats.map((stat, idx) => {
                const bgColors = ['bg-[#BEF264]', 'bg-white', 'bg-[#FB7185] text-white'];
                const tilts = ['-rotate-1', 'rotate-1', '-rotate-1'];
                return (
                  <div
                    key={stat.label}
                    className={`rounded-2xl border-2 border-[#18181B] p-4 shadow-[4px_4px_0px_#18181B] ${
                      bgColors[idx] ?? 'bg-white'
                    } ${tilts[idx] ?? ''}`}
                  >
                    <div className="flex items-baseline gap-0.5">
                      <span className="text-3xl sm:text-4xl font-black">
                        {stat.value}
                      </span>
                      <span className="text-2xl font-black text-[#2563EB] group-hover:text-current">
                        {idx === 2 ? (
                          <span className="text-[#18181B]">{stat.suffix}</span>
                        ) : (
                          stat.suffix
                        )}
                      </span>
                    </div>
                    <p
                      className={`mt-1 text-xs font-bold leading-snug ${
                        idx === 2 ? 'text-white/95' : 'text-zinc-700'
                      }`}
                    >
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Actions + Handwritten Signature */}
            <div className="mt-9 flex flex-wrap items-center gap-6 sm:gap-10">
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 rounded-2xl border-2 border-[#18181B] bg-[#2563EB] hover:bg-[#1D4ED8] text-white pl-6 pr-2.5 py-2.5 text-sm font-extrabold shadow-[4px_4px_0px_#18181B] transition-all hover:-translate-y-0.5 active:translate-y-0.5"
              >
                <span>Kolaborasi &amp; CV</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border-[1.5px] border-[#18181B] bg-[#BEF264] text-[#18181B] transition-transform group-hover:translate-x-0.5">
                  <ArrowRight size={16} strokeWidth={2.5} />
                </span>
              </a>

              <div className="flex flex-col">
                <span className="font-signature text-3xl sm:text-4xl font-bold text-[#18181B] -rotate-3 select-none">
                  {profile.fullName}
                </span>
                <span className="font-mono text-[11px] font-bold tracking-wider text-zinc-500 uppercase">
                  {profile.headlineRole}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

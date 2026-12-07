'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Star } from 'lucide-react';
import Image from 'next/image';
import { profile, tickerItems } from '@/data/portfolio';

export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative pt-28 sm:pt-32 pb-0 overflow-hidden bg-[#FAF9F6] scrapbook-dots"
    >
      {/* Floating Scrapbook Doodles (GPU-accelerated transform only) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Top-left floating 4-point star */}
        <motion.svg
          animate={{ y: [0, -10, 0], rotate: [0, 12, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-6 top-32 sm:left-16 sm:top-36 h-10 w-10 sm:h-12 sm:w-12 text-[#FB7185] will-change-transform"
          viewBox="0 0 48 48"
          fill="currentColor"
        >
          <path
            d="M24 2 L28.5 19.5 L46 24 L28.5 28.5 L24 46 L19.5 28.5 L2 24 L19.5 19.5 Z"
            stroke="#18181B"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </motion.svg>

        {/* Top-right slowly rotating orbit ring */}
        <motion.svg
          animate={{ rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          className="hidden sm:block absolute right-14 top-36 h-20 w-20 text-[#2563EB]/30 will-change-transform"
          viewBox="0 0 100 100"
          fill="none"
        >
          <ellipse
            cx="50"
            cy="50"
            rx="42"
            ry="20"
            transform="rotate(-24 50 50)"
            stroke="#2563EB"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <circle cx="84" cy="34" r="5" fill="#BEF264" stroke="#18181B" strokeWidth="2" />
        </motion.svg>

        {/* Left doodle arrow */}
        <motion.svg
          animate={{ y: [0, 8, 0], x: [0, 4, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden lg:block absolute left-24 bottom-48 h-16 w-20 text-[#F97316] will-change-transform"
          viewBox="0 0 90 70"
          fill="none"
        >
          <path
            d="M10 15 C 35 10, 48 35, 76 48 M62 54 L78 49 L71 34"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top Zine Issue & Available Sticker Row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#18181B] bg-[#BEF264] px-3.5 py-1 text-xs font-extrabold tracking-wide text-[#18181B] shadow-[3px_3px_0px_#18181B] -rotate-1">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-600 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-700" />
            </span>
            {profile.availability}
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#18181B] bg-white px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#18181B]">
            ZINE VOL. 2026 • POLINELA TRPL
          </span>
        </motion.div>

        {/* Stacked Pop-Zine Display Typography + Sitting Cutout Avatar */}
        <div className="relative mt-6 sm:mt-8 flex flex-col items-center text-center">
          {/* Stacked Giant Display Letters */}
          <div className="relative z-10 flex flex-col items-center select-none leading-[0.88]">
            <motion.span
              initial={{ opacity: 0, y: 28, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.05 }}
              className="text-[clamp(2.8rem,11vw,7.4rem)] font-black tracking-tighter text-[#2563EB] hero-outline-text drop-shadow-[5px_5px_0px_#18181B] uppercase"
            >
              PORTFOLIO
            </motion.span>

            <motion.span
              initial={{ opacity: 0, y: 28, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.14 }}
              className="mt-1 text-[clamp(2.2rem,8.5vw,5.6rem)] font-black tracking-tighter text-[#FAF9F6] hero-outline-text drop-shadow-[4px_4px_0px_#18181B] uppercase"
            >
              FRONT-END &amp; UI/UX
            </motion.span>
          </div>

          {/* Visual / Avatar Sitting on Top of the Stacked Letters */}
          <div className="relative z-20 -mt-6 sm:-mt-12 md:-mt-16 flex flex-col items-center">
            <div className="relative flex items-center justify-center">
              {/* Cobalt tilted back card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85, rotate: 0 }}
                animate={{ opacity: 1, scale: 1, rotate: -6 }}
                transition={{ type: 'spring', stiffness: 180, damping: 16, delay: 0.2 }}
                className="absolute inset-0 translate-y-2 rounded-3xl border-2 border-[#18181B] bg-[#2563EB] shadow-[6px_6px_0px_#18181B]"
              />

              {/* Coral peeking sticker card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85, rotate: 0 }}
                animate={{ opacity: 1, scale: 1, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 180, damping: 16, delay: 0.25 }}
                className="absolute inset-0 -translate-x-2 translate-y-1 rounded-3xl border-2 border-[#18181B] bg-[#FB7185]"
              />

              {/* Rotating Stamp Badge (Top Right) */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 240, damping: 15, delay: 0.4 }}
                className="absolute -top-7 -right-6 sm:-right-12 z-30"
              >
                <div className="relative flex h-22 w-22 sm:h-26 sm:w-26 items-center justify-center rounded-full border-2 border-[#18181B] bg-[#BEF264] shadow-[3px_3px_0px_#18181B]">
                  <div className="absolute inset-0 animate-spin-slow">
                    <svg className="h-full w-full" viewBox="0 0 100 100">
                      <path
                        id="heroStampCircle"
                        d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                        fill="none"
                      />
                      <text className="fill-[#18181B] text-[9.5px] font-black tracking-[1.8px] uppercase">
                        <textPath href="#heroStampCircle" startOffset="0%">
                          • HIRE ME • CREATIVE DEV • POLINELA •
                        </textPath>
                      </text>
                    </svg>
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#18181B] bg-[#18181B] text-[#BEF264]">
                    <Sparkles size={16} />
                  </div>
                </div>
              </motion.div>

              {/* Main Polaroid / Cutout Portrait */}
              <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 180, damping: 16, delay: 0.22 }}
                whileHover={{ rotate: 1.5, scale: 1.02 }}
                className="relative z-20 w-[235px] sm:w-[285px] rounded-3xl border-[2.5px] border-[#18181B] bg-white p-2.5 pb-4 shadow-[7px_7px_0px_#18181B] will-change-transform"
              >
                {/* Washi tape top */}
                <div
                  aria-hidden="true"
                  className="absolute -top-3.5 left-1/2 -translate-x-1/2 h-6 w-24 -rotate-2 border border-[#18181B]/40 bg-[#D9F99D]/90 z-30"
                />
                <div className="relative h-[270px] sm:h-[325px] w-full overflow-hidden rounded-2xl border-2 border-[#18181B] bg-zinc-100">
                  <Image
                    src="/ibra.jpg"
                    alt={profile.fullName}
                    fill
                    priority
                    sizes="(max-width: 640px) 235px, 285px"
                    className="object-cover object-[50%_32%]"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between px-1">
                  <span className="font-signature text-xl font-bold text-[#18181B]">
                    ibraa  {profile.monogram}
                  </span>
                  <span className="rounded-md border-[1.5px] border-[#18181B] bg-[#2563EB] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                    15+ PROYEK
                  </span>
                </div>
              </motion.div>

              {/* Floating Left Sticker (Desktop/Tablet) */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 16, delay: 0.36 }}
                whileHover={{ rotate: 0, scale: 1.05 }}
                className="hidden sm:flex absolute -left-24 md:-left-32 top-1/2 -translate-y-1/2 z-30 -rotate-3 flex-col rounded-2xl border-2 border-[#18181B] bg-white px-4 py-3 text-left shadow-[4px_4px_0px_#18181B] will-change-transform"
              >
                <span className="font-mono text-[10px] font-bold uppercase text-[#2563EB]">
                  Track Record
                </span>
                <span className="text-lg font-black text-[#18181B]">15+ Proyek Selesai</span>
                <span className="text-xs font-semibold text-zinc-600">Web &amp; UI Systems</span>
              </motion.div>

              {/* Floating Right Sticker */}
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 16, delay: 0.42 }}
                whileHover={{ rotate: 0, scale: 1.05 }}
                className="hidden sm:flex absolute -right-24 md:-right-32 bottom-12 z-30 rotate-3 items-center gap-2 rounded-full border-2 border-[#18181B] bg-[#FB7185] px-4 py-2 text-white shadow-[4px_4px_0px_#18181B] will-change-transform"
              >
                <Star size={14} fill="currentColor" />
                <span className="text-xs font-extrabold uppercase tracking-wide">
                  UI/UX &amp; Front-End
                </span>
              </motion.div>
            </div>
          </div>

          {/* Crisp Identity & Bio Block Below Cutout */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="mt-8 max-w-2xl"
          >
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#18181B]">
              Halo, saya{' '}
              <span className="relative inline-block px-2">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 h-4 sm:h-5 -rotate-1 bg-[#BEF264] -z-10 border border-[#18181B]/30"
                />
                {profile.fullName}
              </span>
            </h1>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-700">
              Mahasiswa{' '}
              <strong className="font-bold text-[#18181B]">
                Rekayasa Perangkat Lunak Politeknik Negeri Lampung
              </strong>{' '}
              yang berfokus pada pengembangan{' '}
              <span className="font-bold text-[#2563EB]">Front-End</span>,{' '}
              <span className="font-bold text-[#2563EB]">UI/UX Design</span>, dan arsitektur
              sistem web interaktif.
            </p>

            {/* Hero Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => scrollTo('#projects')}
                className="group inline-flex items-center gap-3 rounded-2xl border-2 border-[#18181B] bg-[#2563EB] hover:bg-[#1D4ED8] text-white pl-6 pr-2.5 py-2.5 text-sm font-extrabold shadow-[4px_4px_0px_#18181B] transition-all hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer"
              >
                <span>Lihat Zine Gallery</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border-[1.5px] border-[#18181B] bg-[#BEF264] text-[#18181B] transition-transform group-hover:translate-x-0.5">
                  <ArrowRight size={16} strokeWidth={2.5} />
                </span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo('#contact')}
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#18181B] bg-white hover:bg-[#D9F99D] text-[#18181B] px-6 py-3 text-sm font-extrabold shadow-[4px_4px_0px_#18181B] transition-all hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer"
              >
                <span>Hire Me</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Marquee Ticker Banner */}
      <div className="relative mt-14 sm:mt-16 overflow-hidden border-y-2 border-[#18181B] bg-[#BEF264] py-3.5 sm:py-4">
        <div className="animate-marquee flex items-center whitespace-nowrap">
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <div key={idx} className="flex items-center">
              <span className="mx-5 text-sm sm:text-base font-black tracking-wider uppercase text-[#18181B]">
                {item}
              </span>
              <span className="inline-block h-2.5 w-2.5 rotate-45 border-[1.5px] border-[#18181B] bg-[#FB7185]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

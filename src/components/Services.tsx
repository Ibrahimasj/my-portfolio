'use client';

import { motion } from 'framer-motion';
import { Layout, Globe, Smartphone, ArrowRight, ArrowUpRight } from 'lucide-react';
import { services } from '@/data/portfolio';

const iconMap = {
  1: Layout,
  2: Globe,
  3: Smartphone,
};

const accentBadge = {
  lime: 'bg-[#BEF264] text-[#18181B]',
  cobalt: 'bg-[#2563EB] text-white',
  coral: 'bg-[#FB7185] text-white',
};

export default function Services() {
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="services"
      className="relative py-20 sm:py-24 bg-[#2563EB] text-white overflow-hidden"
    >
      {/* Subtle Zine Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center select-none overflow-hidden opacity-[0.06]"
      >
        <span className="text-[110px] sm:text-[180px] font-black tracking-widest uppercase text-white">
          SERVICES
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#18181B] bg-[#BEF264] px-3 py-1 font-mono text-xs font-bold tracking-wider uppercase text-[#18181B] shadow-[2px_2px_0px_#18181B]"
            >
              <span>WHAT I DO</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white"
            >
              Creative &amp; Engineering Services
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.12 }}
          >
            <button
              type="button"
              onClick={scrollToContact}
              className="group inline-flex items-center gap-2.5 rounded-2xl border-2 border-[#18181B] bg-[#BEF264] hover:bg-[#D9F99D] text-[#18181B] pl-3 pr-5 py-2 text-xs sm:text-sm font-extrabold shadow-[4px_4px_0px_#18181B] transition-all hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border-[1.5px] border-[#18181B] bg-[#18181B] text-[#BEF264] transition-transform group-hover:rotate-45">
                <ArrowUpRight size={15} />
              </span>
              <span>Hubungi Saya</span>
            </button>
          </motion.div>
        </div>

        {/* 3 Pop-Zine Service Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
          {services.map((service, index) => {
            const Icon = iconMap[service.id as keyof typeof iconMap] ?? Layout;
            const tiltClass =
              index === 0 ? 'md:-rotate-1' : index === 2 ? 'md:rotate-1' : 'md:translate-y-1';

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 200, damping: 18, delay: index * 0.1 }}
                whileHover={{ y: -6, rotate: 0 }}
                onClick={scrollToContact}
                className={`group relative flex flex-col justify-between rounded-3xl border-2 border-[#18181B] bg-[#FAF9F6] p-7 sm:p-8 text-[#18181B] shadow-[6px_6px_0px_#18181B] transition-shadow hover:shadow-[10px_10px_0px_#BEF264] cursor-pointer will-change-transform ${tiltClass}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-zinc-500">
                      {service.issue}
                    </span>
                    <span
                      className={`rounded-full border-[1.5px] border-[#18181B] px-3 py-0.5 text-xs font-extrabold ${
                        accentBadge[service.accent]
                      }`}
                    >
                      {service.tag}
                    </span>
                  </div>

                  <div className="mt-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#18181B] bg-[#D9F99D] text-[#18181B] shadow-[3px_3px_0px_#18181B] transition-transform group-hover:scale-105">
                    <Icon size={28} strokeWidth={2.2} />
                  </div>

                  <h3 className="mt-5 text-2xl font-black tracking-tight text-[#18181B]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-700">
                    {service.desc}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t-2 border-dashed border-[#18181B]/20">
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#2563EB] group-hover:translate-x-1 transition-transform">
                    <span>Diskusi Proyek</span>
                    <ArrowRight size={15} />
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

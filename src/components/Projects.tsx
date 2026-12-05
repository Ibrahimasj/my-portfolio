'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowUpRight, ExternalLink, Sparkles } from 'lucide-react';
import { projects, profile, type ProjectItem } from '@/data/portfolio';

function GitHubIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function ProjectVisualPreview({ project }: { project: ProjectItem }) {
  if (project.previewImage) {
    return (
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border-2 border-[#18181B] bg-[#1E1B4B] p-4">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(#BEF264 1px, transparent 1px)',
            backgroundSize: '14px 14px',
          }}
        />
        <div className="relative h-24 w-24 overflow-hidden rounded-2xl border-2 border-[#BEF264] bg-white p-2 shadow-[4px_4px_0px_#2563EB]">
          <Image
            src={project.previewImage}
            alt={`${project.title} preview`}
            fill
            sizes="96px"
            className="object-contain p-1.5"
          />
        </div>
        <span className="absolute bottom-2.5 left-2.5 rounded-md border border-[#18181B] bg-[#BEF264] px-2 py-0.5 font-mono text-[10px] font-black text-[#18181B]">
          {project.accentLabel}
        </span>
      </div>
    );
  }

  if (project.number === '02') {
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border-2 border-[#18181B] bg-[#D9F99D] p-4">
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full border border-[#18181B] bg-[#FB7185]" />
            <span className="h-2.5 w-2.5 rounded-full border border-[#18181B] bg-[#F97316]" />
            <span className="h-2.5 w-2.5 rounded-full border border-[#18181B] bg-[#2563EB]" />
          </div>
          <span className="rounded-md border border-[#18181B] bg-white px-2 py-0.5 font-mono text-[9px] font-black text-[#18181B]">
            FIGMA PROTOTYPE
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-lg border-[1.5px] border-[#18181B] bg-white p-2.5 shadow-[2px_2px_0px_#18181B]">
            <div className="h-2 w-10 rounded-full bg-[#2563EB]" />
            <div className="mt-2 h-2 w-14 rounded-full bg-zinc-200" />
            <div className="mt-1.5 h-6 w-full rounded-md bg-[#FAF9F6] border border-[#18181B]/20" />
          </div>
          <div className="rounded-lg border-[1.5px] border-[#18181B] bg-[#FB7185] p-2.5 text-white shadow-[2px_2px_0px_#18181B]">
            <div className="h-2 w-8 rounded-full bg-white" />
            <div className="mt-2 text-xs font-black">Hasil Tani</div>
            <div className="mt-1 font-mono text-[10px]">Direct Trade</div>
          </div>
        </div>
        <span className="self-start rounded-md border border-[#18181B] bg-white px-2 py-0.5 font-mono text-[10px] font-black text-[#18181B]">
          {project.accentLabel}
        </span>
      </div>
    );
  }

  return (
    <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border-2 border-[#18181B] bg-[#2563EB] p-4 text-white">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] font-black text-[#BEF264]">
          DEPLOY_PIPELINE
        </span>
        <span className="rounded-md border border-[#18181B] bg-[#FB7185] px-2 py-0.5 font-mono text-[9px] font-black text-white">
          DARK / LIGHT
        </span>
      </div>
      {/* Mini dashboard bar chart */}
      <div className="flex items-end gap-2 h-20 rounded-lg border-[1.5px] border-[#18181B] bg-[#1E1B4B] p-3">
        {[42, 68, 52, 88, 65, 95, 76].map((h, i) => (
          <div
            key={i}
            className={`flex-1 rounded-t-sm border border-[#18181B] ${
              i % 3 === 0
                ? 'bg-[#BEF264]'
                : i % 3 === 1
                  ? 'bg-[#FB7185]'
                  : 'bg-white'
            }`}
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
      <span className="self-start rounded-md border border-[#18181B] bg-[#BEF264] px-2 py-0.5 font-mono text-[10px] font-black text-[#18181B]">
        {project.accentLabel}
      </span>
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 bg-[#1E1B4B] text-white overflow-hidden"
    >
      {/* Subtle Blueprint Dot Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage: 'radial-gradient(#BEF264 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#18181B] bg-[#BEF264] px-3.5 py-1 font-mono text-xs font-black uppercase tracking-wider text-[#18181B] shadow-[3px_3px_0px_#2563EB]"
            >
              <Sparkles size={13} />
              <span>NUMBERED ZINE GALLERY</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white"
            >
              Featured Projects
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.12 }}
          >
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-2xl border-2 border-[#18181B] bg-[#FAF9F6] hover:bg-[#BEF264] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-[#18181B] shadow-[4px_4px_0px_#2563EB] transition-all hover:-translate-y-0.5"
            >
              <GitHubIcon size={16} />
              <span>Explore GitHub</span>
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </motion.div>
        </div>

        {/* Numbered Zine Polaroid / Clipping Grid */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                type: 'spring',
                stiffness: 200,
                damping: 20,
                delay: index * 0.1,
              }}
              className="group relative pt-8"
            >
              {/* Giant Outlined Acid Lime Number Behind Card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 left-2 z-0 select-none font-black text-[96px] sm:text-[112px] leading-none tracking-tighter zine-number-outline transition-transform duration-300 group-hover:-translate-y-2"
              >
                {project.number}
              </div>

              {/* Polaroid / Zine Clipping Card */}
              <motion.article
                initial={{ rotate: project.tilt }}
                whileHover={{ rotate: 0, y: -10 }}
                transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                className="relative z-10 flex h-full flex-col justify-between rounded-3xl border-2 border-[#18181B] bg-[#FAF9F6] p-5 pb-6 text-[#18181B] shadow-[8px_8px_0px_#2563EB] transition-shadow group-hover:shadow-[12px_12px_0px_#BEF264] will-change-transform"
              >
                {/* Washi tape at top */}
                <div
                  aria-hidden="true"
                  className={`absolute -top-3 left-1/2 -translate-x-1/2 h-6 w-20 border border-[#18181B]/40 ${
                    index === 0
                      ? 'bg-[#BEF264] -rotate-2'
                      : index === 1
                        ? 'bg-[#FB7185] rotate-2'
                        : 'bg-[#F97316] -rotate-1'
                  }`}
                />

                <div>
                  {/* Polaroid Visual Frame */}
                  <ProjectVisualPreview project={project} />

                  {/* Category + Featured Badge */}
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="rounded-full border-[1.5px] border-[#18181B] bg-white px-3 py-0.5 text-[11px] font-extrabold text-[#2563EB]">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="rounded-full border-[1.5px] border-[#18181B] bg-[#BEF264] px-2.5 py-0.5 font-mono text-[10px] font-black uppercase text-[#18181B]">
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="mt-3 text-2xl font-black tracking-tight text-[#18181B] group-hover:text-[#2563EB] transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-2 text-sm leading-relaxed text-zinc-700">
                    {project.description}
                  </p>
                </div>

                {/* Tags & Hover Action Reveal */}
                <div className="mt-6 pt-4 border-t-2 border-dashed border-[#18181B]/20">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-[#18181B]/40 bg-white px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#18181B]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Live Demo & GitHub Action Buttons (pop up on hover/focus on desktop, visible on mobile) */}
                  <div className="mt-5 flex flex-wrap items-center gap-2.5 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 md:group-focus-within:opacity-100 md:group-focus-within:translate-y-0 transition-all duration-200">
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#18181B] bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-4 py-2 text-xs font-extrabold shadow-[3px_3px_0px_#18181B] transition-transform hover:-translate-y-0.5"
                      >
                        <ExternalLink size={13} />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {project.repo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#18181B] bg-[#BEF264] hover:bg-[#D9F99D] text-[#18181B] px-4 py-2 text-xs font-extrabold shadow-[3px_3px_0px_#18181B] transition-transform hover:-translate-y-0.5"
                      >
                        <GitHubIcon size={13} />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

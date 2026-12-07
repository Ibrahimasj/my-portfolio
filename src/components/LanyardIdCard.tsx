'use client';

import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import Image from 'next/image';
import { Sparkles, MapPin } from 'lucide-react';
import { profile } from '@/data/portfolio';

export default function LanyardIdCard() {
  const cardRef = useRef<HTMLDivElement>(null);

  // Scroll-reactive pendulum physics
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const clampedAngle = useTransform(scrollVelocity, [-2200, 0, 2200], [-13, 0, 13]);
  const smoothScrollSwing = useSpring(clampedAngle, {
    stiffness: 165,
    damping: 13,
    mass: 0.9,
  });

  // Subtle interactive pointer tilt
  const hoverTiltX = useMotionValue(0);
  const hoverTiltY = useMotionValue(0);
  const smoothTiltX = useSpring(hoverTiltX, { stiffness: 260, damping: 20 });
  const smoothTiltY = useSpring(hoverTiltY, { stiffness: 260, damping: 20 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    hoverTiltY.set(relX * 14);
    hoverTiltX.set(-relY * 10);
  };

  const handlePointerLeave = () => {
    hoverTiltX.set(0);
    hoverTiltY.set(0);
  };

  return (
    <div className="relative flex flex-col items-center justify-start pt-2 pb-6 select-none">
      {/* Top Anchor Pin / Hook */}
      <div className="relative z-20 flex flex-col items-center">
        <div className="h-4 w-4 rounded-full border-2 border-[#18181B] bg-[#BEF264] shadow-[2px_2px_0px_#18181B]" />
      </div>

      {/* Outer Pivot: Entrance drop-in & gentle pendulum settle */}
      <motion.div
        initial={{ y: -110, rotate: -8, opacity: 0 }}
        whileInView={{ y: 0, rotate: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{
          y: { type: 'spring', stiffness: 135, damping: 11, mass: 1.15 },
          rotate: { type: 'spring', stiffness: 70, damping: 7, mass: 1.3 },
          opacity: { duration: 0.35 },
        }}
        style={{ transformOrigin: 'top center' }}
        className="relative -mt-2 flex flex-col items-center"
      >
        {/* Inner Pivot: Scroll velocity swing */}
        <motion.div
          style={{
            rotate: smoothScrollSwing,
            transformOrigin: 'top center',
          }}
          className="flex flex-col items-center will-change-transform"
        >
          {/* Woven Lanyard Strap */}
          <div className="relative flex h-20 w-10 flex-col items-center justify-between overflow-hidden border-x-2 border-[#18181B] bg-[#2563EB] py-2 shadow-sm">
            <span className="font-mono text-[8px] font-bold tracking-[0.22em] text-white/90 uppercase [writing-mode:vertical-rl] rotate-180">
              POLINELA • TRPL
            </span>
          </div>

          {/* Metal Clip & Swivel Ring */}
          <div className="relative z-10 -mt-1 flex flex-col items-center">
            <div className="h-3.5 w-8 rounded-sm border-2 border-[#18181B] bg-zinc-200 shadow-sm" />
            <div className="-mt-1 h-4 w-4 rounded-full border-2 border-[#18181B] bg-zinc-300" />
          </div>

          {/* Interactive Draggable & Tiltable ID Badge */}
          <motion.div
            ref={cardRef}
            drag
            dragConstraints={{ top: -8, bottom: 14, left: -24, right: 24 }}
            dragElastic={0.28}
            dragSnapToOrigin
            whileHover={{ scale: 1.025, rotate: 2 }}
            whileDrag={{ scale: 1.04, cursor: 'grabbing' }}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            style={{
              rotateX: smoothTiltX,
              rotateY: smoothTiltY,
              transformPerspective: 900,
            }}
            className="group relative -mt-2 w-[280px] sm:w-[305px] cursor-grab rounded-2xl border-2 border-[#18181B] bg-[#FAF9F6] p-4 shadow-[7px_7px_0px_#18181B] transition-shadow hover:shadow-[10px_10px_0px_#2563EB] will-change-transform"
          >
            {/* Washi Tape Accent on Top Corner */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 -right-4 h-6 w-16 rotate-12 border border-[#18181B]/40 bg-[#FB7185]/85 shadow-xs"
            />

            {/* Card Header Punch Slot & Issue Tag */}
            <div className="flex items-center justify-between border-b-2 border-dashed border-[#18181B]/25 pb-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full border border-[#18181B] bg-[#BEF264]" />
                <span className="font-mono text-[10px] font-bold tracking-wider text-[#18181B] uppercase">
                  CREATOR PASS
                </span>
              </div>
              {/* Punch-hole graphic */}
              <div className="h-2.5 w-10 rounded-full border-2 border-[#18181B] bg-zinc-200" />
              <span className="font-mono text-[10px] font-bold text-[#2563EB]">
                #03-YRS
              </span>
            </div>

            {/* Avatar + Monogram Badge */}
            <div className="mt-4 flex items-center gap-3.5">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 border-[#18181B] bg-[#2563EB] shadow-[3px_3px_0px_#18181B]">
                <Image
                  src="/ibra.jpg"
                  alt={profile.fullName}
                  fill
                  sizes="80px"
                  className="object-cover object-[50%_30%]"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="inline-flex items-center gap-1 rounded-md border-[1.5px] border-[#18181B] bg-[#1E1B4B] px-2 py-0.5 font-mono text-[11px] font-bold tracking-widest text-[#BEF264]">
                  {profile.monogram}
                </div>
                <h3 className="mt-1.5 text-base font-extrabold leading-tight text-[#18181B]">
                  {profile.fullName}
                </h3>
                <p className="mt-1 inline-block rounded-md border-[1.5px] border-[#18181B] bg-[#BEF264] px-2 py-0.5 text-[11px] font-extrabold text-[#18181B]">
                  {profile.role}
                </p>
              </div>
            </div>

            {/* Campus & Meta Info */}
            <div className="mt-4 space-y-2 rounded-xl border-[1.5px] border-[#18181B] bg-white p-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-[10px] font-bold uppercase text-zinc-500">
                  Major
                </span>
                <span className="font-bold text-[#18181B]">D4 TRPL • Polinela</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-[10px] font-bold uppercase text-zinc-500">
                  Focus
                </span>
                <span className="font-bold text-[#2563EB]">Web &amp; UI Systems</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-[10px] font-bold uppercase text-zinc-500">
                  Base
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-zinc-700">
                  <MapPin size={11} className="text-[#FB7185]" />
                  Lampung, ID
                </span>
              </div>
            </div>

            {/* Bottom Barcode & Status Strip */}
            <div className="mt-3.5 flex items-center justify-between pt-1">
              <div className="flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span className="font-mono text-[10px] font-bold uppercase text-[#18181B]">
                  {profile.availability}
                </span>
              </div>

              {/* Zine Barcode */}
              <div aria-hidden="true" className="flex items-end gap-[2px] h-5">
                {[3, 1, 2, 1, 3, 2, 1, 2, 3, 1, 2].map((w, i) => (
                  <span
                    key={i}
                    className="h-full bg-[#18181B]"
                    style={{ width: `${w}px` }}
                  />
                ))}
              </div>
            </div>

            {/* Drag hint sticker */}
            <div className="mt-2.5 flex items-center justify-center gap-1 font-mono text-[10px] font-semibold text-zinc-500">
              <Sparkles size={11} className="text-[#F97316]" />
              <span>Tarik atau geser kartu • Scroll untuk ayunan</span>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

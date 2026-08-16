"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const pills = [
  { label: "ALNEX.AI", color: "bg-brand-blue text-white", x: "8%", y: "12%" },
  { label: "HYPER KIDZ", color: "bg-brand-pink text-white", x: "72%", y: "8%" },
  { label: "STRATEGY", color: "bg-white text-ink", x: "-6%", y: "46%" },
  { label: "SCALE", color: "bg-brand-green text-ink", x: "78%", y: "48%" },
  { label: "BUILD", color: "bg-brand-orange text-white", x: "4%", y: "78%" },
  { label: "GROW", color: "bg-brand-yellow text-ink", x: "70%", y: "82%" },
];

export function HeroVisual({ src, alt }: { src?: string; alt: string }) {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-[460px]">
      <motion.div
        className="absolute -left-8 top-10 size-28 rounded-full bg-brand-yellow/40 blur-2xl"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-6 bottom-16 size-32 rounded-full bg-brand-pink/30 blur-2xl"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-10 -top-4 size-16 rounded-full bg-brand-purple/30 blur-xl"
        animate={{ x: [0, 8, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative h-full overflow-hidden rounded-[2rem] shadow-[0_30px_80px_-40px_rgba(23,32,51,0.45)]">
        {src ? (
          <Image src={src} alt={alt} fill className="object-cover" priority sizes="460px" />
        ) : (
          <div className="h-full bg-brand-blue/10" />
        )}
      </div>
      {pills.map((p, i) => (
        <motion.span
          key={p.label}
          className={`absolute z-10 rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-wide shadow-md ${p.color}`}
          style={{ left: p.x, top: p.y }}
          animate={{ y: [0, i % 2 === 0 ? -8 : 8, 0] }}
          transition={{ duration: 5 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.06 }}
        >
          {p.label}
        </motion.span>
      ))}
    </div>
  );
}

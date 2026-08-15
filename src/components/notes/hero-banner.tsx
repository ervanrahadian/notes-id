import { motion } from "motion/react";

const PERSONAL_SITE_URL = "https://ervanrahadian.web.app";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

interface HeroBannerProps {
  noteCount: number;
  doneCount: number;
}

export function HeroBanner({ noteCount, doneCount }: HeroBannerProps) {
  return (
    <section
      id="home"
      aria-label="Welcome"
      className="relative animate-aurora overflow-hidden bg-linear-90 from-brand-600 via-violet-600 to-accent-500 bg-size-[300%_300%] pb-16 pt-28"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.22),transparent_60%)]"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative mx-auto w-full max-w-6xl px-5 text-center"
      >
        <motion.h1
          variants={item}
          className="text-4xl font-extrabold tracking-tight text-white drop-shadow-md sm:text-5xl"
        >
          Notes.id
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-3 text-base font-medium text-white/90 sm:text-lg"
        >
          Capture ideas, track progress, keep moving.
        </motion.p>

        <motion.p
          variants={item}
          className="mt-2 text-sm text-white/75 sm:text-base"
        >
          by{" "}
          <a
            href={PERSONAL_SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-white underline-offset-4 transition-colors hover:text-accent-300 hover:underline"
          >
            Ervan Rahadian
          </a>
        </motion.p>

        <motion.dl
          variants={item}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <div className="rounded-2xl border border-white/25 bg-white/20 px-5 py-3 backdrop-blur-sm">
            <dt className="text-xs font-medium uppercase tracking-wide text-white/70">
              Total
            </dt>
            <dd className="text-2xl font-bold text-white">{noteCount}</dd>
          </div>
          <div className="rounded-2xl border border-white/25 bg-white/20 px-5 py-3 backdrop-blur-sm">
            <dt className="text-xs font-medium uppercase tracking-wide text-white/70">
              Done
            </dt>
            <dd className="text-2xl font-bold text-white">{doneCount}</dd>
          </div>
          <div className="rounded-2xl border border-white/25 bg-white/20 px-5 py-3 backdrop-blur-sm">
            <dt className="text-xs font-medium uppercase tracking-wide text-white/70">
              In Progress
            </dt>
            <dd className="text-2xl font-bold text-white">
              {noteCount - doneCount}
            </dd>
          </div>
        </motion.dl>
      </motion.div>
    </section>
  );
}

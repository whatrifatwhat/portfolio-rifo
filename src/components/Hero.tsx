import { motion } from 'framer-motion';
import { ArrowRight, Send } from 'lucide-react';
import { mediaKitData } from '../data/portfolio';
import { Scene3D } from './Scene3D';
import { CountUp } from './CountUp';

export function Hero() {
  const { identity, heroStats } = mediaKitData;

  return (
    <section id="top" className="relative overflow-hidden bg-white">
      {/* Full-bleed Vermilion Hero Stage with 3D WebGL + Editorial Portrait */}
      <div className="hero-vermilion relative min-h-[640px] w-full overflow-hidden pt-20 pb-24 sm:min-h-[720px] sm:pt-24 sm:pb-28">
        {/* Live 3D Three.js Wireframe Core & Orbitals */}
        <Scene3D />

        {/* Editorial Portrait Blended into Vermilion Stage */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="relative h-[460px] w-[460px] sm:h-[580px] sm:w-[580px]">
            <img
              src={identity.avatar}
              alt="RiF0 editorial portrait"
              loading="eager"
              className="h-full w-full rounded-full object-cover object-top opacity-85 mix-blend-multiply contrast-125 grayscale"
            />
          </div>
        </div>

        {/* Soft bottom white mist transition matching reference */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-white via-white/70 to-transparent"
        />

        {/* Foreground Editorial Typography */}
        <div className="relative z-10 mx-auto flex min-h-[520px] max-w-[1180px] flex-col justify-between px-5 sm:min-h-[580px] sm:px-8">
          <div className="pt-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/15 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-white backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              {identity.handle} · {identity.status}
            </span>
          </div>

          <div className="mt-auto grid items-end gap-6 pb-8 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-8"
            >
              <h1 className="font-display text-5xl font-bold leading-[0.98] tracking-[-0.035em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.22)] sm:text-7xl lg:text-[84px]">
                Crafting Viral AI
                <br />
                Demos &amp; Builds.
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-4 lg:pb-2"
            >
              <p className="text-base font-medium leading-snug text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.25)] sm:text-lg">
                I break down AI tools, workflows &amp; open-source models for{' '}
                <span className="underline decoration-white/60 underline-offset-4">
                  22.1M+ feed views
                </span>
                .
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href={identity.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2a2a2a]"
                >
                  <Send className="h-3.5 w-3.5" />
                  Telegram {identity.telegramHandle}
                </a>
                <a
                  href="#rates"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#111111]/15 bg-white/90 px-4 py-2 text-xs font-semibold text-[#111111] backdrop-blur-sm transition-colors hover:bg-white"
                >
                  Rates ($20–$100)
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Clean White Verified Snapshot Bar directly under hero mist */}
      <div className="mx-auto max-w-[1180px] px-5 pb-12 sm:px-8">
        <div className="grid grid-cols-1 gap-4 border-y border-[#EAEAE7] py-6 sm:grid-cols-3 sm:gap-8">
          {heroStats.map((stat) => (
            <div key={stat.label} className="flex items-baseline justify-between sm:block">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#777777]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E63B19]" />
                {stat.label}
              </div>
              <div className="mt-1.5 flex items-baseline gap-2.5">
                <span className="tabular-nums font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl">
                  <CountUp value={stat.value} />
                </span>
                <span className="tabular-nums rounded-full bg-[#FFF1EE] px-2.5 py-0.5 font-mono text-xs font-medium text-[#E63B19]">
                  {stat.delta}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Send } from 'lucide-react';
import { mediaKitData } from '../data/portfolio';
import { TiltCard3D } from './TiltCard3D';
import { CountUp } from './CountUp';

export function Hero() {
  const { identity, heroStats } = mediaKitData;

  return (
    <section
      id="top"
      className="swiss-grid-bg relative border-b border-[#232629] pt-14"
    >
      <div className="mx-auto max-w-[1160px] border-x border-[#232629] bg-[#08090A]/65 backdrop-blur-[1px]">
        <div className="grid lg:grid-cols-12">
          {/* Left 8 Columns: Typography & Direct CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between border-b border-[#232629] p-6 sm:p-10 lg:col-span-8 lg:border-r lg:border-b-0 lg:p-12"
          >
            <div>
              <div className="inline-flex items-center gap-2 border border-[#232629] bg-[#0F1112]/90 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A9CDB8]">
                <span className="h-1.5 w-1.5 bg-[#3E8E7E]" />
                {identity.status}
              </div>

              <div className="mt-7 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h1 className="font-display text-5xl font-bold tracking-[-0.04em] text-[#F2F4F3] sm:text-7xl">
                  {identity.name}
                </h1>
                <a
                  href={identity.xUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-base text-[#8B9491] transition-colors hover:text-[#A9CDB8] sm:text-lg"
                >
                  {identity.handle}
                </a>
              </div>

              <p className="mt-4 max-w-2xl font-display text-xl font-medium leading-snug tracking-tight text-[#D7DFDC] sm:text-2xl">
                {identity.headline}
              </p>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A1ACA8] sm:text-[15px]">
                {identity.subhead}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={identity.xDmUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-[#F2F4F3] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#08090A] transition-colors hover:bg-[#A9CDB8]"
                >
                  DM on X
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href={identity.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-[#3E8E7E] bg-[#123B36]/55 px-5 py-3 font-mono text-xs font-medium uppercase tracking-wider text-[#E4EEEA] transition-colors hover:bg-[#3E8E7E]"
                >
                  <Send className="h-3.5 w-3.5" />
                  Telegram {identity.telegramHandle}
                </a>

                <a
                  href="#rates"
                  className="inline-flex items-center gap-2 border border-[#232629] bg-[#0F1112]/90 px-5 py-3 font-mono text-xs uppercase tracking-wider text-[#C6CECB] transition-colors hover:border-[#8B9491] hover:text-[#F2F4F3]"
                >
                  View Rates ($20–$100)
                  <ArrowDownRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Bottom 3-cell Verified Snapshot with Animated CountUp */}
            <div className="mt-10 grid grid-cols-1 gap-px border border-[#232629] bg-[#232629] sm:grid-cols-3">
              {heroStats.map((stat) => (
                <div key={stat.label} className="bg-[#0B0D0E]/90 p-4 sm:p-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8B9491]">
                    {stat.label}
                  </div>
                  <div className="mt-1.5 flex items-baseline justify-between gap-2">
                    <span className="tabular-nums font-display text-2xl font-bold tracking-tight text-[#F2F4F3] sm:text-3xl">
                      <CountUp value={stat.value} />
                    </span>
                    <span className="tabular-nums font-mono text-[11px] text-[#52B788]">
                      {stat.delta}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right 4 Columns: Interactive 3D Layered Portrait Plate */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col justify-between bg-[#0B0D0E]/75 p-6 sm:p-8 lg:col-span-4"
          >
            <div>
              <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-[#8B9491]">
                <span>3D CREATOR DOSSIER</span>
                <span>ID // 0XRIF0</span>
              </div>

              <TiltCard3D maxTilt={7} className="border border-[#232629] bg-[#08090A]/90 p-2.5">
                {/* Registration crosshairs at elevated Z depth */}
                <span
                  style={{ transform: 'translateZ(26px)' }}
                  className="pointer-events-none absolute -top-px -left-px z-20 h-3 w-3 border-t-2 border-l-2 border-[#A9CDB8]"
                />
                <span
                  style={{ transform: 'translateZ(26px)' }}
                  className="pointer-events-none absolute -top-px -right-px z-20 h-3 w-3 border-t-2 border-r-2 border-[#A9CDB8]"
                />
                <span
                  style={{ transform: 'translateZ(26px)' }}
                  className="pointer-events-none absolute -bottom-px -left-px z-20 h-3 w-3 border-b-2 border-l-2 border-[#A9CDB8]"
                />
                <span
                  style={{ transform: 'translateZ(26px)' }}
                  className="pointer-events-none absolute -bottom-px -right-px z-20 h-3 w-3 border-b-2 border-r-2 border-[#A9CDB8]"
                />

                <div style={{ transform: 'translateZ(14px)' }} className="relative overflow-hidden">
                  <img
                    src={identity.avatar}
                    alt="RiF0 portrait"
                    loading="eager"
                    className="aspect-square w-full object-cover grayscale contrast-110"
                  />
                  <div
                    style={{ transform: 'translateZ(28px)' }}
                    className="absolute right-2.5 bottom-2.5 border border-[#3E8E7E]/70 bg-[#08090A]/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#A9CDB8]"
                  >
                    VERIFIED · 22.1M 90D
                  </div>
                </div>
              </TiltCard3D>
            </div>

            <div className="mt-6 space-y-2 border-t border-[#232629] pt-4 font-mono text-[11px]">
              <div className="text-[#A9CDB8]">{identity.bioLine}</div>
              <div className="flex items-center justify-between text-[#8B9491]">
                <span>{identity.joined}</span>
                <a
                  href={identity.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#C6CECB] underline decoration-[#2D3135] underline-offset-4 hover:text-[#F2F4F3]"
                >
                  GitHub {identity.githubHandle}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

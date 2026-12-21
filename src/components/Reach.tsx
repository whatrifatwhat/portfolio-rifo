import { useState } from 'react';
import { motion } from 'framer-motion';
import { mediaKitData } from '../data/portfolio';
import { CountUp } from './CountUp';

export function Reach() {
  const { reach } = mediaKitData;
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  return (
    <section
      id="reach"
      className="scroll-mt-14 border-b border-[#232629] bg-[#08090A]/80 backdrop-blur-[2px]"
    >
      <div className="mx-auto max-w-[1160px] border-x border-[#232629]">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-3 border-b border-[#232629] px-6 py-6 sm:flex-row sm:items-end sm:px-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#3E8E7E]">
              01 // REACH &amp; VELOCITY
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#F2F4F3] sm:text-3xl">
              Verified 90-Day X Performance
            </h2>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8B9491]">
            {reach.periodLabel}
          </span>
        </div>

        {/* Main Headline Impressions + Daily Surge Bar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="grid border-b border-[#232629] lg:grid-cols-12"
        >
          <div className="flex flex-col justify-between border-b border-[#232629] bg-[#0B0D0E]/90 p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8B9491]">
                {reach.headlineMetric.label}
              </div>
              <div className="mt-3 flex flex-wrap items-baseline gap-3">
                <span className="tabular-nums font-display text-5xl font-bold tracking-[-0.04em] text-[#F2F4F3] sm:text-6xl">
                  <CountUp value={reach.headlineMetric.value} />
                </span>
                <span className="tabular-nums border border-[#3E8E7E]/50 bg-[#123B36]/60 px-2 py-0.5 font-mono text-xs text-[#A9CDB8]">
                  {reach.headlineMetric.delta}
                </span>
              </div>
            </div>

            <div className="mt-8 border-t border-[#232629] pt-4 font-mono text-xs text-[#8B9491]">
              <div>{reach.headlineMetric.peakNote}</div>
              <div className="mt-1 text-[11px] text-[#66706D]">
                Source: X Account Analytics · 3M Window
              </div>
            </div>
          </div>

          {/* 44-Bar Daily Impressions Trajectory with staggered spring reveal */}
          <div className="flex flex-col justify-between bg-[#08090A]/85 p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-[#8B9491]">
              <span>DAILY IMPRESSION TRAJECTORY (SEP 23 – DEC 21)</span>
              <span className="tabular-nums text-[#A9CDB8]">
                {hoveredBar !== null
                  ? `Day ${hoveredBar + 1} · Index ${reach.dailyBars[hoveredBar]}%`
                  : 'Peak: 9.0M+ / day'}
              </span>
            </div>

            <div
              className="mt-6 flex h-36 items-end gap-[3px] border-b border-[#232629] pb-1 sm:h-40 sm:gap-1"
              onMouseLeave={() => setHoveredBar(null)}
            >
              {reach.dailyBars.map((val, idx) => {
                const isPeak = val >= 30;
                const isHovered = hoveredBar === idx;
                return (
                  <motion.div
                    key={idx}
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.012,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onMouseEnter={() => setHoveredBar(idx)}
                    style={{
                      height: `${Math.max(val, 3)}%`,
                      transformOrigin: 'bottom',
                    }}
                    className={`flex-1 transition-colors ${
                      isHovered
                        ? 'bg-[#E4EEEA]'
                        : isPeak
                        ? 'bg-[#3E8E7E]'
                        : val >= 8
                        ? 'bg-[#3E8E7E]/55'
                        : 'bg-[#232629]'
                    }`}
                  />
                );
              })}
            </div>

            <div className="mt-2.5 flex justify-between font-mono text-[10px] uppercase tracking-wider text-[#66706D]">
              <span>SEP 23</span>
              <span>OCT 23</span>
              <span>NOV 23</span>
              <span className="text-[#A9CDB8]">DEC 20–21 (SURGE)</span>
            </div>
          </div>
        </motion.div>

        {/* 8-Cell Swiss Metric Matrix */}
        <div className="grid grid-cols-2 gap-px border-b border-[#232629] bg-[#232629] sm:grid-cols-4">
          {reach.metrics.map((m) => (
            <div
              key={m.id}
              className="bg-[#08090A]/90 p-5 transition-colors hover:bg-[#0F1112] sm:p-6"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8B9491]">
                {m.label}
              </div>
              <div className="mt-2 tabular-nums font-display text-2xl font-bold tracking-tight text-[#F2F4F3] sm:text-3xl">
                <CountUp value={m.value} />
              </div>
              <div className="mt-1.5 tabular-nums font-mono text-[11px] text-[#52B788]">
                {m.delta}
              </div>
            </div>
          ))}
        </div>

        {/* Follower Quality Bar */}
        <div className="grid grid-cols-1 gap-px bg-[#232629] sm:grid-cols-3">
          <div className="bg-[#0B0D0E]/90 px-6 py-4 sm:px-8">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8B9491]">
              TOTAL FOLLOWERS
            </span>
            <div className="mt-1 tabular-nums font-display text-xl font-bold text-[#F2F4F3]">
              <CountUp value={reach.followers.total} />
            </div>
          </div>
          <div className="bg-[#0B0D0E]/90 px-6 py-4 sm:px-8">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8B9491]">
              ACTIVE FOLLOWERS (24H)
            </span>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="tabular-nums font-display text-xl font-bold text-[#F2F4F3]">
                <CountUp value={reach.followers.active24h} />
              </span>
              <span className="tabular-nums font-mono text-xs text-[#52B788]">
                {reach.followers.activeRatio} active
              </span>
            </div>
          </div>
          <div className="bg-[#0B0D0E]/90 px-6 py-4 sm:px-8">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8B9491]">
              VERIFIED FOLLOWERS
            </span>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="tabular-nums font-display text-xl font-bold text-[#F2F4F3]">
                <CountUp value={reach.followers.verified} />
              </span>
              <span className="tabular-nums font-mono text-xs text-[#A9CDB8]">
                {reach.followers.verifiedRatio} of base
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

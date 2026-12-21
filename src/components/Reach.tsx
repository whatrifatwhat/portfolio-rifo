import { useState } from 'react';
import { motion } from 'framer-motion';
import { mediaKitData } from '../data/portfolio';
import { CountUp } from './CountUp';

export function Reach() {
  const { reach } = mediaKitData;
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  return (
    <section id="reach" className="scroll-mt-20 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        {/* Editorial Section Header matching reference */}
        <div className="grid items-end gap-6 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#555555]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E63B19]" />
              VERIFIED REACH
            </span>
          </div>
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#111111] sm:text-4xl">
              Verified 90-Day X Performance.
            </h2>
          </div>
          <div className="lg:col-span-3 lg:text-right">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#777777]">
              SEP 23 – DEC 21, 2026
            </span>
          </div>
        </div>

        {/* Headline Impressions + Interactive Vermilion Daily Surge Chart */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="grid gap-6 lg:grid-cols-12"
        >
          <div className="flex flex-col justify-between rounded-2xl border border-[#EAEAE7] bg-[#F8F8F6] p-7 lg:col-span-5">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.12em] text-[#666666]">
                {reach.headlineMetric.label}
              </div>
              <div className="mt-3 flex flex-wrap items-baseline gap-3">
                <span className="tabular-nums font-display text-5xl font-bold tracking-[-0.04em] text-[#111111] sm:text-6xl">
                  <CountUp value={reach.headlineMetric.value} />
                </span>
                <span className="tabular-nums rounded-full bg-[#E63B19] px-3 py-1 font-mono text-xs font-semibold text-white">
                  {reach.headlineMetric.delta}
                </span>
              </div>
            </div>

            <div className="mt-8 border-t border-[#E5E5E2] pt-4 text-xs text-[#666666]">
              <div className="font-medium text-[#111111]">
                {reach.headlineMetric.peakNote}
              </div>
              <div className="mt-1 font-mono text-[11px] text-[#888888]">
                Source: X Account Analytics · 3M Window
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#EAEAE7] bg-white p-7 lg:col-span-7">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-[#777777]">
              <span>DAILY IMPRESSION TRAJECTORY</span>
              <span className="tabular-nums font-semibold text-[#E63B19]">
                {hoveredBar !== null
                  ? `Day ${hoveredBar + 1} · Index ${reach.dailyBars[hoveredBar]}%`
                  : 'Peak: 9.0M+ / day'}
              </span>
            </div>

            <div
              className="mt-6 flex h-36 items-end gap-[3px] border-b border-[#EAEAE7] pb-1 sm:h-40 sm:gap-1"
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
                    className={`flex-1 rounded-t-[2px] transition-colors ${
                      isHovered
                        ? 'bg-[#111111]'
                        : isPeak
                        ? 'bg-[#E63B19]'
                        : val >= 8
                        ? 'bg-[#E63B19]/55'
                        : 'bg-[#E5E5E2]'
                    }`}
                  />
                );
              })}
            </div>

            <div className="mt-2.5 flex justify-between font-mono text-[10px] uppercase tracking-wider text-[#888888]">
              <span>SEP 23</span>
              <span>OCT 23</span>
              <span>NOV 23</span>
              <span className="font-semibold text-[#E63B19]">DEC 20–21 SURGE</span>
            </div>
          </div>
        </motion.div>

        {/* 8-Metric Clean Grid */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {reach.metrics.map((m) => (
            <div
              key={m.id}
              className="rounded-xl border border-[#EAEAE7] bg-white p-5 transition-colors hover:border-[#E63B19]/40"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#777777]">
                {m.label}
              </div>
              <div className="mt-2 tabular-nums font-display text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl">
                <CountUp value={m.value} />
              </div>
              <div className="mt-1 tabular-nums font-mono text-[11px] font-medium text-[#E63B19]">
                {m.delta}
              </div>
            </div>
          ))}
        </div>

        {/* Follower Quality Bar */}
        <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-[#EAEAE7] bg-[#F8F8F6] p-6 sm:grid-cols-3">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#777777]">
              TOTAL FOLLOWERS
            </span>
            <div className="mt-1 tabular-nums font-display text-2xl font-bold text-[#111111]">
              <CountUp value={reach.followers.total} />
            </div>
          </div>
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#777777]">
              ACTIVE FOLLOWERS (24H)
            </span>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="tabular-nums font-display text-2xl font-bold text-[#111111]">
                <CountUp value={reach.followers.active24h} />
              </span>
              <span className="tabular-nums font-mono text-xs font-medium text-[#E63B19]">
                {reach.followers.activeRatio} active
              </span>
            </div>
          </div>
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#777777]">
              VERIFIED FOLLOWERS
            </span>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="tabular-nums font-display text-2xl font-bold text-[#111111]">
                <CountUp value={reach.followers.verified} />
              </span>
              <span className="tabular-nums font-mono text-xs text-[#666666]">
                {reach.followers.verifiedRatio} of base
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

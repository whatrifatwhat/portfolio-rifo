import { motion } from 'framer-motion';
import { mediaKitData } from '../data/portfolio';

export function Audience() {
  const { audience } = mediaKitData;

  return (
    <section
      id="audience"
      className="scroll-mt-14 border-b border-[#232629] bg-[#08090A]"
    >
      <div className="mx-auto max-w-[1160px] border-x border-[#232629]">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-3 border-b border-[#232629] px-6 py-6 sm:flex-row sm:items-end sm:px-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#3E8E7E]">
              02 // AUDIENCE PROFILE
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#F2F4F3] sm:text-3xl">
              Who Watches &amp; Engages
            </h2>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8B9491]">
            {audience.periodLabel}
          </span>
        </div>

        {/* 2x2 Swiss Bento Grid */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
          className="grid gap-px bg-[#232629] lg:grid-cols-12"
        >
          {/* Geography */}
          <div className="bg-[#0B0D0E] p-6 sm:p-8 lg:col-span-6">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8B9491]">
                TOP MARKETS (BY LIKES)
              </span>
              <span className="font-mono text-xs text-[#A9CDB8]">
                #1 United States · 12.6%
              </span>
            </div>

            <div className="mt-6 space-y-3.5">
              {audience.countries.map((c) => (
                <div key={c.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-6 font-mono text-[10px] text-[#8B9491]">
                        {c.code}
                      </span>
                      <span
                        className={
                          c.top ? 'font-medium text-[#F2F4F3]' : 'text-[#C6CECB]'
                        }
                      >
                        {c.name}
                      </span>
                    </div>
                    <span className="tabular-nums font-mono text-[#F2F4F3]">
                      {c.pct.toFixed(1)}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-[#181B1D]">
                    <div
                      style={{ width: `${c.pct}%` }}
                      className={`h-full ${
                        c.top
                          ? 'bg-[#3E8E7E]'
                          : c.name.startsWith('Other')
                          ? 'bg-[#3A4044]'
                          : 'bg-[#A9CDB8]/70'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Age Distribution */}
          <div className="bg-[#0B0D0E] p-6 sm:p-8 lg:col-span-6">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8B9491]">
                AGE DISTRIBUTION
              </span>
              <span className="font-mono text-xs text-[#A9CDB8]">
                {audience.ageSummary}
              </span>
            </div>

            <div className="mt-6 space-y-3">
              {audience.ages.map((a) => (
                <div key={a.range} className="grid grid-cols-12 items-center gap-3">
                  <span className="col-span-2 font-mono text-xs text-[#8B9491]">
                    {a.range}
                  </span>
                  <div className="col-span-8 h-2 bg-[#181B1D]">
                    <div
                      style={{ width: `${(a.pct / 50) * 100}%` }}
                      className={`h-full ${
                        a.highlight ? 'bg-[#3E8E7E]' : 'bg-[#3A4044]'
                      }`}
                    />
                  </div>
                  <span className="col-span-2 text-right tabular-nums font-mono text-xs text-[#F2F4F3]">
                    {a.pct.toFixed(1)}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Gender & Devices */}
          <div className="flex flex-col justify-between bg-[#08090A] p-6 sm:p-8 lg:col-span-6">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8B9491]">
                GENDER SPLIT
              </span>
              <div className="mt-4 flex h-3 w-full gap-px bg-[#08090A]">
                <div
                  style={{ width: `${audience.gender[0].pct}%` }}
                  className="bg-[#3E8E7E]"
                  title="Male 85.5%"
                />
                <div
                  style={{ width: `${audience.gender[1].pct}%` }}
                  className="bg-[#A9CDB8]"
                  title="Female 13.8%"
                />
                <div
                  style={{ width: `${audience.gender[2].pct}%` }}
                  className="bg-[#4B5257]"
                  title="Not specified 0.7%"
                />
              </div>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs">
                {audience.gender.map((g, i) => (
                  <div key={g.label} className="flex items-center gap-2">
                    <span
                      className={`h-2 w-2 ${
                        i === 0
                          ? 'bg-[#3E8E7E]'
                          : i === 1
                          ? 'bg-[#A9CDB8]'
                          : 'bg-[#4B5257]'
                      }`}
                    />
                    <span className="text-[#8B9491]">{g.label}</span>
                    <span className="tabular-nums text-[#F2F4F3]">{g.pct}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-[#232629] pt-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8B9491]">
                DEVICE SHARE
              </span>
              <div className="mt-4 grid grid-cols-3 gap-px border border-[#232629] bg-[#232629]">
                {audience.devices.map((d) => (
                  <div key={d.name} className="bg-[#0B0D0E] p-3.5">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#8B9491]">
                      {d.name}
                    </div>
                    <div className="mt-1 tabular-nums font-display text-xl font-bold text-[#F2F4F3]">
                      {d.pct}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Active Engagement Heatmap */}
          <div className="bg-[#08090A] p-6 sm:p-8 lg:col-span-6">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8B9491]">
                ACTIVE WINDOWS (LAST 28D)
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#8B9491]">
                LOW → PEAK
              </span>
            </div>

            <div className="mt-5 space-y-1.5">
              {audience.activeMatrix.map((row, rIdx) => (
                <div key={audience.activeRows[rIdx]} className="grid grid-cols-8 items-center gap-1.5">
                  <span className="font-mono text-[10px] text-[#8B9491]">
                    {audience.activeRows[rIdx]}
                  </span>
                  {row.map((level, cIdx) => (
                    <div
                      key={cIdx}
                      className={`h-5 border border-[#191C1E] ${
                        level === 4
                          ? 'bg-[#3E8E7E]'
                          : level === 3
                          ? 'bg-[#3E8E7E]/65'
                          : level === 2
                          ? 'bg-[#123B36]'
                          : 'bg-[#101314]'
                      }`}
                      title={`${audience.activeDays[cIdx]} ${audience.activeRows[rIdx]}`}
                    />
                  ))}
                </div>
              ))}
              <div className="grid grid-cols-8 gap-1.5 pt-1">
                <span />
                {audience.activeDays.map((day) => (
                  <span
                    key={day}
                    className="text-center font-mono text-[10px] text-[#8B9491]"
                  >
                    {day}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

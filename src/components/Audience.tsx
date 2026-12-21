import { motion } from 'framer-motion';
import { mediaKitData } from '../data/portfolio';

export function Audience() {
  const { audience } = mediaKitData;

  return (
    <section id="audience" className="scroll-mt-20 border-t border-[#EAEAE7] bg-[#F8F8F6] py-16 sm:py-24">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="grid items-end gap-6 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#555555]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E63B19]" />
              AUDIENCE PROFILE
            </span>
          </div>
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#111111] sm:text-4xl">
              Who Watches &amp; Engages.
            </h2>
          </div>
          <div className="lg:col-span-3 lg:text-right">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#777777]">
              BASED ON LIKES · 3M
            </span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="grid gap-6 lg:grid-cols-12"
        >
          {/* Geography */}
          <div className="rounded-2xl border border-[#EAEAE7] bg-white p-7 lg:col-span-6">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#666666]">
                TOP MARKETS
              </span>
              <span className="font-mono text-xs font-semibold text-[#E63B19]">
                #1 United States · 12.6%
              </span>
            </div>

            <div className="mt-6 space-y-3.5">
              {audience.countries.map((c) => (
                <div key={c.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-6 font-mono text-[10px] text-[#888888]">
                        {c.code}
                      </span>
                      <span className={c.top ? 'font-semibold text-[#111111]' : 'text-[#444444]'}>
                        {c.name}
                      </span>
                    </div>
                    <span className="tabular-nums font-mono font-medium text-[#111111]">
                      {c.pct.toFixed(1)}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#F0F0ED]">
                    <div
                      style={{ width: `${c.pct}%` }}
                      className={`h-full rounded-full ${
                        c.top
                          ? 'bg-[#E63B19]'
                          : c.name.startsWith('Other')
                          ? 'bg-[#CCCCCC]'
                          : 'bg-[#111111]/75'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Age Distribution */}
          <div className="rounded-2xl border border-[#EAEAE7] bg-white p-7 lg:col-span-6">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#666666]">
                AGE DISTRIBUTION
              </span>
              <span className="font-mono text-xs font-semibold text-[#E63B19]">
                {audience.ageSummary}
              </span>
            </div>

            <div className="mt-6 space-y-3">
              {audience.ages.map((a) => (
                <div key={a.range} className="grid grid-cols-12 items-center gap-3">
                  <span className="col-span-2 font-mono text-xs text-[#666666]">
                    {a.range}
                  </span>
                  <div className="col-span-8 h-2 rounded-full bg-[#F0F0ED]">
                    <div
                      style={{ width: `${(a.pct / 50) * 100}%` }}
                      className={`h-full rounded-full ${
                        a.highlight ? 'bg-[#E63B19]' : 'bg-[#D2D2CE]'
                      }`}
                    />
                  </div>
                  <span className="col-span-2 text-right tabular-nums font-mono text-xs font-medium text-[#111111]">
                    {a.pct.toFixed(1)}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Gender & Devices */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#EAEAE7] bg-white p-7 lg:col-span-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#666666]">
                GENDER SPLIT
              </span>
              <div className="mt-4 flex h-3 w-full gap-1 overflow-hidden rounded-full">
                <div
                  style={{ width: `${audience.gender[0].pct}%` }}
                  className="bg-[#E63B19]"
                  title="Male 85.5%"
                />
                <div
                  style={{ width: `${audience.gender[1].pct}%` }}
                  className="bg-[#111111]"
                  title="Female 13.8%"
                />
                <div
                  style={{ width: `${audience.gender[2].pct}%` }}
                  className="bg-[#CCCCCC]"
                  title="Not specified 0.7%"
                />
              </div>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs">
                {audience.gender.map((g, i) => (
                  <div key={g.label} className="flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        i === 0 ? 'bg-[#E63B19]' : i === 1 ? 'bg-[#111111]' : 'bg-[#CCCCCC]'
                      }`}
                    />
                    <span className="text-[#666666]">{g.label}</span>
                    <span className="tabular-nums font-semibold text-[#111111]">{g.pct}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-[#EAEAE7] pt-6">
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#666666]">
                DEVICE SHARE
              </span>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {audience.devices.map((d) => (
                  <div key={d.name} className="rounded-xl bg-[#F8F8F6] p-3.5">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#777777]">
                      {d.name}
                    </div>
                    <div className="mt-1 tabular-nums font-display text-xl font-bold text-[#111111]">
                      {d.pct}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Active Engagement Heatmap */}
          <div className="rounded-2xl border border-[#EAEAE7] bg-white p-7 lg:col-span-6">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#666666]">
                ACTIVE WINDOWS (28D)
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#888888]">
                LOW → PEAK
              </span>
            </div>

            <div className="mt-5 space-y-1.5">
              {audience.activeMatrix.map((row, rIdx) => (
                <div key={audience.activeRows[rIdx]} className="grid grid-cols-8 items-center gap-1.5">
                  <span className="font-mono text-[10px] text-[#888888]">
                    {audience.activeRows[rIdx]}
                  </span>
                  {row.map((level, cIdx) => (
                    <div
                      key={cIdx}
                      className={`h-5 rounded-[4px] ${
                        level === 4
                          ? 'bg-[#E63B19]'
                          : level === 3
                          ? 'bg-[#E63B19]/65'
                          : level === 2
                          ? 'bg-[#E63B19]/25'
                          : 'bg-[#F0F0ED]'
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
                    className="text-center font-mono text-[10px] text-[#888888]"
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

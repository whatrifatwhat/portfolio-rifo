import { ArrowRight, Check } from 'lucide-react';
import { mediaKitData } from '../data/portfolio';
import { TiltCard3D } from './TiltCard3D';

export function Rates() {
  const { rates } = mediaKitData;

  return (
    <section id="rates" className="scroll-mt-20 border-t border-[#EAEAE7] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="grid items-end gap-6 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#555555]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E63B19]" />
              RATE CARD
            </span>
          </div>
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#111111] sm:text-4xl">
              Transparent Sponsorship Rates.
            </h2>
          </div>
          <div className="lg:col-span-3 lg:text-right">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#777777]">
              PAYMENT IN USD
            </span>
          </div>
        </div>

        {/* 4-Column 3D Tilt Rate Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {rates.map((tier) => (
            <TiltCard3D
              key={tier.index}
              maxTilt={5}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition-shadow ${
                tier.featured
                  ? 'border-[#E63B19] bg-[#111111] text-white shadow-[0_16px_40px_rgba(230,59,25,0.16)]'
                  : 'border-[#EAEAE7] bg-[#F8F8F6] text-[#111111] hover:border-[#111111]/30'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[11px] ${
                      tier.featured ? 'text-white/60' : 'text-[#777777]'
                    }`}
                  >
                    {tier.index} · {tier.unit}
                  </span>
                  {tier.badge && (
                    <span className="rounded-full bg-[#E63B19] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                      {tier.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-display text-xl font-bold tracking-tight">
                  {tier.name}
                </h3>

                <div
                  style={{ transform: 'translateZ(18px)' }}
                  className="mt-3 tabular-nums font-display text-4xl font-bold tracking-[-0.03em]"
                >
                  {tier.price}
                </div>

                <p
                  className={`mt-3 text-xs leading-relaxed ${
                    tier.featured ? 'text-white/75' : 'text-[#666666]'
                  }`}
                >
                  {tier.summary}
                </p>

                <ul
                  className={`mt-6 space-y-2.5 border-t pt-5 ${
                    tier.featured ? 'border-white/15' : 'border-[#E5E5E2]'
                  }`}
                >
                  {tier.deliverables.map((item) => (
                    <li
                      key={item}
                      className={`flex items-start gap-2 text-xs leading-relaxed ${
                        tier.featured ? 'text-white/85' : 'text-[#444444]'
                      }`}
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E63B19]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={tier.ctaHref}
                target="_blank"
                rel="noreferrer"
                className={`group mt-8 inline-flex w-full items-center justify-between rounded-full py-2 pr-4 pl-2 text-xs font-semibold transition-colors ${
                  tier.featured
                    ? 'bg-[#E63B19] text-white hover:bg-[#ff4d24]'
                    : 'bg-[#111111] text-white hover:bg-[#E63B19]'
                }`}
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#111111] transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
                <span>{tier.ctaLabel}</span>
                <span className="w-2" />
              </a>
            </TiltCard3D>
          ))}
        </div>

        <p className="mt-6 font-mono text-[11px] text-[#777777]">
          NOTE: AI tools, developer products, SaaS, and open-source model platforms. Paid sponsorships are clearly disclosed.
        </p>
      </div>
    </section>
  );
}

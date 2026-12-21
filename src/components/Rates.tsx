import { ArrowUpRight, Check } from 'lucide-react';
import { mediaKitData } from '../data/portfolio';
import { TiltCard3D } from './TiltCard3D';

export function Rates() {
  const { rates } = mediaKitData;

  return (
    <section
      id="rates"
      className="scroll-mt-14 border-b border-[#232629] bg-[#08090A]/80 backdrop-blur-[2px]"
    >
      <div className="mx-auto max-w-[1160px] border-x border-[#232629]">
        <div className="flex flex-col justify-between gap-3 border-b border-[#232629] px-6 py-6 sm:flex-row sm:items-end sm:px-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#3E8E7E]">
              04 // SPONSORSHIP RATES
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#F2F4F3] sm:text-3xl">
              Solo Posts &amp; Launch Packages
            </h2>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8B9491]">
            PAYMENT IN USD · TRANSPARENT PRICING
          </span>
        </div>

        {/* 4-Column 3D Tilt Rate Matrix */}
        <div className="grid gap-px bg-[#232629] md:grid-cols-2 lg:grid-cols-4">
          {rates.map((tier) => (
            <TiltCard3D
              key={tier.index}
              maxTilt={5}
              className={`flex flex-col justify-between p-6 sm:p-7 ${
                tier.featured
                  ? 'bg-[#0F1816]/95 ring-1 ring-inset ring-[#3E8E7E]/70'
                  : 'bg-[#0B0D0E]/95'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#8B9491]">
                    {tier.index} // {tier.unit}
                  </span>
                  {tier.badge && (
                    <span className="bg-[#3E8E7E] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#08090A]">
                      {tier.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-[#F2F4F3]">
                  {tier.name}
                </h3>

                <div
                  style={{ transform: 'translateZ(18px)' }}
                  className="mt-3 tabular-nums font-display text-4xl font-bold tracking-[-0.03em] text-[#F2F4F3]"
                >
                  {tier.price}
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#8B9491]">
                  {tier.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[#232629] pt-5">
                  {tier.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#C6CECB]"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3E8E7E]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={tier.ctaHref}
                target="_blank"
                rel="noreferrer"
                className={`mt-8 inline-flex w-full items-center justify-between border px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
                  tier.featured
                    ? 'border-[#F2F4F3] bg-[#F2F4F3] text-[#08090A] hover:bg-[#A9CDB8]'
                    : 'border-[#232629] bg-[#08090A] text-[#E4EEEA] hover:border-[#3E8E7E] hover:bg-[#123B36]/50'
                }`}
              >
                {tier.ctaLabel}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </TiltCard3D>
          ))}
        </div>

        <div className="border-t border-[#232629] bg-[#08090A]/90 px-6 py-4 font-mono text-[11px] text-[#8B9491] sm:px-10">
          NOTE: AI tools, developer products, SaaS, and open-source model platforms. Paid sponsorships are clearly disclosed.
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 border-t border-[#A9CDB8]/10 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-mono text-xs uppercase tracking-widest text-[#3E8E7E]">
          03 / Journey
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#E4EEEA] sm:text-4xl">
          Journey &amp; Collaborations
        </h2>

        <div className="relative mt-12 space-y-8 before:absolute before:top-2 before:bottom-2 before:left-[15px] before:w-px before:bg-gradient-to-b before:from-[#3E8E7E] before:via-[#A9CDB8]/25 before:to-transparent md:before:left-[19px]">
          {portfolioData.experience.map((item, idx) => (
            <motion.div
              key={`${item.company}-${item.period}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative pl-12 md:pl-14"
            >
              {/* Timeline node */}
              <span className="absolute top-1.5 left-0 flex h-8 w-8 items-center justify-center rounded-full border border-[#3E8E7E] bg-[#0a1f1c] text-[#A9CDB8] shadow-[0_0_20px_rgba(62,142,126,0.35)] md:h-10 md:w-10">
                <Briefcase className="h-3.5 w-3.5 md:h-4 md:w-4" />
              </span>

              <div className="rounded-2xl border border-[#A9CDB8]/15 bg-[#123B36]/45 p-6 transition-colors hover:border-[#3E8E7E]/70">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#E4EEEA]">
                      {item.role}
                    </h3>
                    <p className="text-sm font-medium text-[#A9CDB8]">
                      {item.company}
                    </p>
                  </div>
                  <div className="font-mono text-xs text-[#A9CDB8]/80 sm:text-right">
                    <div>{item.period}</div>
                    <div className="text-[#A9CDB8]/55">{item.location}</div>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#E4EEEA]/85">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {item.highlights.map((bullet, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A9CDB8]/80"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3E8E7E]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-[#A9CDB8]/10 bg-[#0a1f1c]/70 px-2.5 py-1 font-mono text-[11px] text-[#A9CDB8]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { Cpu, Layers, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const principleIcons = [Cpu, Layers, Sparkles];

export function About() {
  const { about, skills } = portfolioData;

  return (
    <section id="about" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="grid gap-12 lg:grid-cols-12 lg:gap-16"
        >
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-widest text-[#3E8E7E]">
              01 / About
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#E4EEEA] sm:text-4xl">
              {about.title}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#A9CDB8]/85">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-5">
            {about.principles.map((principle, idx) => {
              const Icon = principleIcons[idx % principleIcons.length];
              return (
                <motion.div
                  key={principle.title}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="rounded-2xl border border-[#A9CDB8]/15 bg-[#123B36]/55 p-5 transition-colors hover:border-[#3E8E7E]/70"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#3E8E7E]/40 bg-[#3E8E7E]/20 text-[#A9CDB8]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#E4EEEA]">
                        {principle.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#A9CDB8]/80">
                        {principle.detail}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Skills Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-16 grid gap-6 md:grid-cols-3"
        >
          {skills.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-[#A9CDB8]/15 bg-[#123B36]/40 p-6"
            >
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#A9CDB8]">
                {group.category}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-[#A9CDB8]/15 bg-[#0a1f1c]/80 px-3 py-1.5 text-xs font-medium text-[#E4EEEA] transition-colors hover:border-[#3E8E7E] hover:bg-[#123B36]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

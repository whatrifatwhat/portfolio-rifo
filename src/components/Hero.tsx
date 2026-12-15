import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Github, Send, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function Hero() {
  const { personal, stats } = portfolioData;

  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Ambient forest/jade glow + subtle sage grid */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[440px] w-[740px] -translate-x-1/2 rounded-full bg-[#3E8E7E]/25 blur-[130px]" />
      <div className="pointer-events-none absolute top-28 right-1/4 h-[260px] w-[360px] rounded-full bg-[#A9CDB8]/15 blur-[110px]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2.5 rounded-full border border-[#A9CDB8]/20 bg-[#123B36]/80 px-3.5 py-1.5 text-xs font-medium text-[#E4EEEA] backdrop-blur-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A9CDB8] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3E8E7E]" />
          </span>
          {personal.availability}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="mt-7 max-w-4xl font-display text-4xl font-bold tracking-tight text-[#E4EEEA] sm:text-6xl lg:text-7xl lg:leading-[1.06]"
        >
          Hi, I&apos;m{' '}
          <span className="bg-gradient-to-r from-[#E4EEEA] via-[#A9CDB8] to-[#3E8E7E] bg-clip-text text-transparent">
            {personal.name}
          </span>
          .
          <br />
          <span className="text-[#E4EEEA]/90">{personal.headline}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-[#A9CDB8]/85 sm:text-lg"
        >
          {personal.subheadline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24 }}
          className="mt-9 flex flex-wrap items-center gap-3.5"
        >
          <a
            href={personal.socials.twitter}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-[#E4EEEA] px-6 py-3 text-sm font-semibold text-[#123B36] transition-all hover:bg-[#A9CDB8]"
          >
            Follow {personal.handle} on X
            <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <a
            href={personal.socials.telegram}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#3E8E7E]/70 bg-[#3E8E7E]/25 px-5 py-3 text-sm font-medium text-[#E4EEEA] transition-all hover:border-[#A9CDB8]/60 hover:bg-[#3E8E7E]"
          >
            <Send className="h-4 w-4" />
            {personal.telegramHandle}
          </a>

          <a
            href={personal.socials.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#A9CDB8]/25 bg-[#123B36]/70 px-5 py-3 text-sm font-medium text-[#E4EEEA] transition-all hover:border-[#A9CDB8]/50 hover:bg-[#123B36]"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>

          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full border border-[#A9CDB8]/15 bg-transparent px-4 py-3 text-sm font-medium text-[#A9CDB8] transition-all hover:border-[#A9CDB8]/35 hover:text-[#E4EEEA]"
          >
            Explore Repos
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.32 }}
          className="mt-6 flex flex-wrap items-center gap-2 font-mono text-xs text-[#A9CDB8]/70"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#3E8E7E]" />
          <span>{personal.role}</span>
          <span>•</span>
          <span>{personal.location}</span>
        </motion.div>

        {/* Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.36 }}
          className="mt-16 grid grid-cols-2 gap-4 rounded-2xl border border-[#A9CDB8]/15 bg-[#123B36]/55 p-6 sm:grid-cols-4 sm:gap-6 sm:p-8"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="font-display text-2xl font-bold text-[#E4EEEA] sm:text-3xl">
                {stat.value}
              </div>
              <div className="text-xs font-medium text-[#A9CDB8]/80 sm:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

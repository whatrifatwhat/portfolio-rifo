import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Sparkles, X } from 'lucide-react';
import { portfolioData, type Project } from '../data/portfolio';

const categories = ['All', 'GitHub Repos', 'AI & Content', 'Gaming'] as const;

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered =
    activeCategory === 'All'
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="scroll-mt-20 border-t border-[#A9CDB8]/10 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#3E8E7E]">
              02 / Work &amp; Focus
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#E4EEEA] sm:text-4xl">
              Featured Projects &amp; Showcases
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-[#E4EEEA] text-[#123B36]'
                      : 'border border-[#A9CDB8]/20 bg-[#123B36]/50 text-[#A9CDB8] hover:border-[#3E8E7E] hover:text-[#E4EEEA]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="mt-12 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                onClick={() => setSelectedProject(project)}
                className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#A9CDB8]/15 bg-[#123B36]/45 transition-all hover:border-[#3E8E7E] hover:bg-[#123B36]/75"
              >
                {/* Decorative top accent header */}
                <div
                  className={`relative h-36 w-full bg-gradient-to-br ${project.accent} border-b border-[#A9CDB8]/10 p-6`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#A9CDB8]/25 bg-[#0a1f1c]/60 px-3 py-1 font-mono text-[11px] text-[#E4EEEA] backdrop-blur-md">
                      {project.category} • {project.year}
                    </span>
                    {project.metrics && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#3E8E7E]/50 bg-[#123B36]/80 px-2.5 py-1 text-[11px] font-medium text-[#A9CDB8]">
                        <Sparkles className="h-3 w-3 text-[#3E8E7E]" />
                        {project.metrics}
                      </span>
                    )}
                  </div>
                  <div className="mt-7 flex items-center justify-between gap-3">
                    <h3 className="font-display text-xl font-bold text-[#E4EEEA] transition-colors group-hover:text-[#A9CDB8] sm:text-2xl">
                      {project.title}
                    </h3>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#A9CDB8]/25 bg-[#0a1f1c]/50 text-[#A9CDB8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E4EEEA]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-sm font-medium text-[#E4EEEA]">
                      {project.tagline}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A9CDB8]/80">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#A9CDB8]/10 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-[#0a1f1c]/70 px-2.5 py-1 font-mono text-[11px] text-[#A9CDB8]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div
                      className="flex items-center gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} source code`}
                          className="rounded-lg border border-[#A9CDB8]/20 p-2 text-[#A9CDB8] transition-colors hover:border-[#3E8E7E] hover:text-[#E4EEEA]"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      )}
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} link`}
                        className="rounded-lg border border-[#A9CDB8]/20 p-2 text-[#A9CDB8] transition-colors hover:border-[#3E8E7E] hover:text-[#E4EEEA]"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#061412]/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#A9CDB8]/20 bg-[#123B36] shadow-2xl"
            >
              <div
                className={`bg-gradient-to-br ${selectedProject.accent} border-b border-[#A9CDB8]/15 p-6`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs text-[#A9CDB8]">
                      {selectedProject.category} • {selectedProject.year}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#E4EEEA]">
                      {selectedProject.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close modal"
                    className="rounded-lg border border-[#A9CDB8]/25 bg-[#0a1f1c]/50 p-2 text-[#A9CDB8] transition-colors hover:text-[#E4EEEA]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="p-6">
                <p className="text-sm font-medium text-[#A9CDB8]">
                  {selectedProject.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#E4EEEA]/85">
                  {selectedProject.description}
                </p>

                {selectedProject.metrics && (
                  <div className="mt-5 rounded-xl border border-[#3E8E7E]/40 bg-[#0a1f1c]/50 px-4 py-3 text-xs font-medium text-[#A9CDB8]">
                    Highlight: {selectedProject.metrics}
                  </div>
                )}

                <div className="mt-5">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#A9CDB8]/70">
                    Focus &amp; Stack
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedProject.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg border border-[#A9CDB8]/15 bg-[#0a1f1c]/60 px-3 py-1 font-mono text-xs text-[#E4EEEA]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#E4EEEA] px-5 py-2.5 text-sm font-semibold text-[#123B36] transition-colors hover:bg-[#A9CDB8]"
                  >
                    {selectedProject.liveUrl.includes('github.com')
                      ? 'Open on GitHub'
                      : 'View on X'}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  {selectedProject.repoUrl &&
                    selectedProject.repoUrl !== selectedProject.liveUrl && (
                      <a
                        href={selectedProject.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#A9CDB8]/25 bg-[#0a1f1c]/50 px-5 py-2.5 text-sm font-medium text-[#E4EEEA] transition-colors hover:border-[#3E8E7E]"
                      >
                        <Github className="h-4 w-4" />
                        GitHub
                      </a>
                    )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

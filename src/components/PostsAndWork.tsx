import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import { mediaKitData } from '../data/portfolio';
import { TiltCard3D } from './TiltCard3D';

const tags = ['ALL', 'AI TOOL', 'AI DEMO', 'AI AGENTS', 'VIRAL TAKE'] as const;

export function PostsAndWork() {
  const [filter, setFilter] = useState<(typeof tags)[number]>('ALL');
  const { posts, capabilities, githubBuilds, identity } = mediaKitData;

  const visiblePosts =
    filter === 'ALL' ? posts : posts.filter((p) => p.tag === filter);

  return (
    <>
      {/* WORK SHOWCASE // POSTS & DEMOS */}
      <section id="posts" className="scroll-mt-20 border-t border-[#EAEAE7] bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="grid items-end gap-6 pb-10 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#555555]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E63B19]" />
                WORK SHOWCASE
              </span>
            </div>
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#111111] sm:text-4xl">
                A Selection of My Best Posts.
              </h2>
            </div>
            <div className="lg:col-span-3 lg:text-right">
              <a
                href={identity.xUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#E63B19] py-1.5 pr-4 pl-2 text-xs font-semibold text-white transition-colors hover:bg-[#cc2f10]"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#E63B19] transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
                View All on X
              </a>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="mb-8 flex flex-wrap gap-2">
            {tags.map((t) => {
              const active = filter === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setFilter(t)}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider transition-colors ${
                    active
                      ? 'bg-[#111111] text-white'
                      : 'border border-[#E5E5E2] bg-[#F8F8F6] text-[#555555] hover:border-[#111111] hover:text-[#111111]'
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>

          {/* 3-Column 3D Tilt Showcase Grid */}
          <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visiblePosts.map((post) => (
              <TiltCard3D
                key={post.id}
                maxTilt={4}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#EAEAE7] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.03)] transition-shadow hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)]"
              >
                <div>
                  {post.thumbnail ? (
                    <a
                      href={post.url}
                      target="_blank"
                      rel="noreferrer"
                      className="relative block aspect-video w-full overflow-hidden bg-[#111111]"
                    >
                      <img
                        src={post.thumbnail}
                        alt={post.title}
                        loading="eager"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <div className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#111111]">
                        {post.tag}
                      </div>
                      {post.duration && (
                        <div className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-[#111111]/85 px-2.5 py-0.5 font-mono text-[10px] text-white">
                          <Play className="h-2.5 w-2.5 fill-current" />
                          {post.duration}
                        </div>
                      )}
                    </a>
                  ) : (
                    <div className="flex items-center justify-between border-b border-[#F0F0ED] bg-[#F8F8F6] px-5 py-3.5">
                      <span className="rounded-full bg-[#111111] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                        {post.tag}
                      </span>
                      <span className="font-mono text-[10px] text-[#777777]">
                        {post.postedAgo}
                      </span>
                    </div>
                  )}

                  <div className="p-5">
                    <div className="flex items-center justify-between font-mono text-[11px] text-[#777777]">
                      <span>{post.postedAgo}</span>
                      <span className="tabular-nums font-semibold text-[#E63B19]">
                        {post.views} views
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-[#111111]">
                      {post.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#666666]">
                      {post.caption}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#F0F0ED] px-5 py-3.5">
                  <div className="flex items-center gap-3 tabular-nums font-mono text-[11px] text-[#777777]">
                    <span>♥ {post.likes}</span>
                    <span>★ {post.bookmarks}</span>
                    <span>↻ {post.reposts}</span>
                  </div>
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#111111] transition-colors hover:text-[#E63B19]"
                  >
                    View Post
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </TiltCard3D>
            ))}
          </motion.div>

          {/* Creative Solutions That Work (Capabilities) */}
          <div className="mt-20 border-t border-[#EAEAE7] pt-16">
            <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#111111] sm:text-3xl">
              Creative Formats That Work.
            </h3>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {capabilities.map((cap) => (
                <div
                  key={cap.index}
                  className="rounded-2xl border border-[#EAEAE7] bg-[#F8F8F6] p-6"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E63B19]/10 font-mono text-xs font-bold text-[#E63B19]">
                    {cap.index}
                  </span>
                  <h4 className="mt-4 font-display text-lg font-bold text-[#111111]">
                    {cap.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#666666]">
                    {cap.detail}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cap.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#E5E5E2] bg-white px-2.5 py-0.5 font-mono text-[10px] text-[#444444]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GITHUB & TECHNICAL BUILDS */}
      <section id="builds" className="scroll-mt-20 border-t border-[#EAEAE7] bg-[#F8F8F6] py-16 sm:py-24">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="grid items-end gap-6 pb-10 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#555555]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E63B19]" />
                GITHUB RADAR
              </span>
            </div>
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#111111] sm:text-4xl">
                Open-Source &amp; Technical Builds.
              </h2>
            </div>
            <div className="lg:col-span-3 lg:text-right">
              <a
                href={identity.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#111111] hover:text-[#E63B19]"
              >
                github.com/whatrifatwhat
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {githubBuilds.map((repo) => (
              <TiltCard3D
                key={repo.name}
                maxTilt={4}
                className="group rounded-2xl border border-[#EAEAE7] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.02)] transition-shadow hover:shadow-[0_12px_28px_rgba(0,0,0,0.07)]"
              >
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-full flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#777777]">
                      <span className="rounded-full bg-[#FFF1EE] px-2.5 py-0.5 font-semibold text-[#E63B19]">
                        {repo.language}
                      </span>
                      <span>{repo.updated}</span>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <h3 className="font-display text-xl font-bold text-[#111111] group-hover:text-[#E63B19]">
                        {repo.name}
                      </h3>
                      <ArrowUpRight className="h-4 w-4 text-[#777777] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E63B19]" />
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#666666]">
                      {repo.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#F0F0ED] pt-3 font-mono text-[11px] text-[#888888]">
                    {repo.origin}
                  </div>
                </a>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';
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
      {/* 03 // POSTS & DEMOS */}
      <section
        id="posts"
        className="scroll-mt-14 border-b border-[#232629] bg-[#08090A]/80 backdrop-blur-[2px]"
      >
        <div className="mx-auto max-w-[1160px] border-x border-[#232629]">
          <div className="flex flex-col justify-between gap-4 border-b border-[#232629] px-6 py-6 md:flex-row md:items-end md:px-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#3E8E7E]">
                03 // POSTS THAT LANDED
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#F2F4F3] sm:text-3xl">
                Recent X Showcases &amp; Demos
              </h2>
            </div>

            <div className="flex flex-wrap gap-1">
              {tags.map((t) => {
                const active = filter === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setFilter(t)}
                    className={`border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                      active
                        ? 'border-[#F2F4F3] bg-[#F2F4F3] text-[#08090A]'
                        : 'border-[#232629] bg-[#0F1112] text-[#8B9491] hover:border-[#8B9491] hover:text-[#F2F4F3]'
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3-Column Swiss Post Grid with subtle 3D tilt */}
          <motion.div
            layout
            className="grid gap-px bg-[#232629] md:grid-cols-2 lg:grid-cols-3"
          >
            {visiblePosts.map((post) => (
              <TiltCard3D
                key={post.id}
                maxTilt={4}
                className="group flex flex-col justify-between bg-[#0B0D0E]/95 transition-colors hover:bg-[#101315]"
              >
                <div>
                  {post.thumbnail ? (
                    <a
                      href={post.url}
                      target="_blank"
                      rel="noreferrer"
                      className="relative block aspect-video w-full overflow-hidden border-b border-[#232629] bg-[#08090A]"
                    >
                      <img
                        src={post.thumbnail}
                        alt={post.title}
                        loading="eager"
                        className="h-full w-full object-cover opacity-85 transition-all duration-300 group-hover:scale-[1.03] group-hover:opacity-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#08090A]/80 via-transparent to-transparent" />
                      <div className="absolute top-3 left-3 border border-[#232629] bg-[#08090A]/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#A9CDB8]">
                        {post.tag}
                      </div>
                      {post.duration && (
                        <div className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-[#232629] bg-[#08090A]/90 px-2 py-0.5 font-mono text-[10px] text-[#F2F4F3]">
                          <Play className="h-2.5 w-2.5 fill-current" />
                          {post.duration}
                        </div>
                      )}
                    </a>
                  ) : (
                    <div className="flex items-center justify-between border-b border-[#232629] bg-[#08090A] px-5 py-3">
                      <span className="border border-[#232629] bg-[#0F1112] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#A9CDB8]">
                        {post.tag}
                      </span>
                      <span className="font-mono text-[10px] text-[#8B9491]">
                        {post.postedAgo}
                      </span>
                    </div>
                  )}

                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[#8B9491]">
                      <span>{post.postedAgo}</span>
                      <span className="tabular-nums text-[#A9CDB8]">
                        {post.views} views
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-base font-semibold tracking-tight text-[#F2F4F3]">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#8B9491]">
                      {post.caption}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#232629] px-5 py-3.5 sm:px-6">
                  <div className="flex items-center gap-3 tabular-nums font-mono text-[11px] text-[#8B9491]">
                    <span>♥ {post.likes}</span>
                    <span>★ {post.bookmarks}</span>
                    <span>↻ {post.reposts}</span>
                  </div>
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#E4EEEA] transition-colors hover:text-[#3E8E7E]"
                  >
                    Open on X
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </TiltCard3D>
            ))}
          </motion.div>

          {/* What I Produce Strip */}
          <div className="grid gap-px border-t border-[#232629] bg-[#232629] md:grid-cols-3">
            {capabilities.map((cap) => (
              <div key={cap.index} className="bg-[#08090A]/90 p-6 sm:p-8">
                <span className="font-mono text-xs text-[#3E8E7E]">{cap.index}</span>
                <h3 className="mt-2 font-display text-lg font-semibold tracking-tight text-[#F2F4F3]">
                  {cap.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#8B9491] sm:text-sm">
                  {cap.detail}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cap.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#232629] bg-[#0F1112] px-2 py-0.5 font-mono text-[10px] text-[#A9CDB8]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03B // TECHNICAL & GITHUB BUILDS */}
      <section
        id="builds"
        className="scroll-mt-14 border-b border-[#232629] bg-[#08090A]/80 backdrop-blur-[2px]"
      >
        <div className="mx-auto max-w-[1160px] border-x border-[#232629]">
          <div className="flex flex-col justify-between gap-3 border-b border-[#232629] px-6 py-6 sm:flex-row sm:items-end sm:px-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#3E8E7E]">
                03B // GITHUB &amp; SYSTEMS RADAR
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#F2F4F3] sm:text-3xl">
                Open-Source &amp; Technical Explorations
              </h2>
            </div>
            <a
              href={identity.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-[#A9CDB8] transition-colors hover:text-[#F2F4F3]"
            >
              github.com/whatrifatwhat
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid gap-px bg-[#232629] md:grid-cols-3">
            {githubBuilds.map((repo) => (
              <TiltCard3D
                key={repo.name}
                maxTilt={4}
                className="group bg-[#0B0D0E]/95 transition-colors hover:bg-[#101315]"
              >
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-full flex-col justify-between p-6 sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#8B9491]">
                      <span className="border border-[#232629] bg-[#08090A] px-2 py-0.5 text-[#A9CDB8]">
                        {repo.language}
                      </span>
                      <span>{repo.updated}</span>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <h3 className="font-display text-xl font-bold tracking-tight text-[#F2F4F3] group-hover:text-[#A9CDB8]">
                        {repo.name}
                      </h3>
                      <ArrowUpRight className="h-4 w-4 text-[#8B9491] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F2F4F3]" />
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#8B9491] sm:text-sm">
                      {repo.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#232629] pt-3 font-mono text-[11px] text-[#66706D]">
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

import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { mediaKitData } from '../data/portfolio';

const navLinks = [
  { label: 'Reach', href: '#reach' },
  { label: 'Audience', href: '#audience' },
  { label: 'Posts', href: '#posts' },
  { label: 'Builds', href: '#builds' },
  { label: 'Rates', href: '#rates' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('');
  const { identity } = mediaKitData;

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveHash(`#${visible.target.id}`);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0.1, 0.35] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#232629] bg-[#08090A]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1160px] items-center justify-between px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5 text-sm font-semibold text-[#F2F4F3]">
          <img
            src={identity.avatar}
            alt="RiF0 avatar"
            width={26}
            height={26}
            loading="eager"
            className="h-6 w-6 border border-[#2D3135] object-cover"
          />
          <span className="font-display tracking-tight">{identity.name}</span>
          <span className="hidden border border-[#232629] bg-[#0F1112] px-1.5 py-0.5 font-mono text-[11px] font-normal text-[#8B9491] sm:inline-block">
            {identity.handle}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                  isActive
                    ? 'bg-[#15181A] text-[#F2F4F3]'
                    : 'text-[#8B9491] hover:text-[#F2F4F3]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={identity.telegramUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden border border-[#232629] bg-[#0F1112] px-3 py-1.5 font-mono text-xs text-[#A9CDB8] transition-colors hover:border-[#3E8E7E] hover:text-[#F2F4F3] sm:inline-flex"
          >
            {identity.telegramHandle}
          </a>
          <a
            href={identity.xDmUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 bg-[#F2F4F3] px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wide text-[#08090A] transition-colors hover:bg-[#A9CDB8]"
          >
            DM on X
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-8 w-8 items-center justify-center border border-[#232629] bg-[#0F1112] text-[#F2F4F3] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Scroll-linked 1px telemetry progress line */}
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="h-px w-full bg-[#3E8E7E]"
      />

      {mobileOpen && (
        <div className="border-t border-[#232629] bg-[#08090A] md:hidden">
          <div className="grid grid-cols-2 gap-px bg-[#232629]">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="bg-[#0B0D0E] px-4 py-3 font-mono text-xs uppercase tracking-wider text-[#C6CECB] transition-colors hover:bg-[#131618] hover:text-[#F2F4F3]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="border-t border-[#232629] p-3">
            <a
              href={identity.telegramUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-1.5 border border-[#3E8E7E]/60 bg-[#123B36]/40 py-2.5 font-mono text-xs text-[#E4EEEA]"
            >
              Telegram {identity.telegramHandle}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

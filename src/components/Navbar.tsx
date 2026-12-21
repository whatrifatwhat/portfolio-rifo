import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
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
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { identity } = mediaKitData;

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#EAEAE7] bg-white/95 text-[#111111] backdrop-blur-md'
          : 'bg-transparent text-white'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 text-base font-bold tracking-tight">
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
              scrolled
                ? 'bg-[#E63B19] text-white'
                : 'bg-white text-[#E63B19]'
            }`}
          >
            R
          </span>
          <span className="font-display">
            {identity.name}
            <span className={scrolled ? 'text-[#E63B19]' : 'text-white/80'}>.</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                scrolled
                  ? 'text-[#555555] hover:text-[#111111]'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={identity.xDmUrl}
            target="_blank"
            rel="noreferrer"
            className={`group inline-flex items-center gap-2.5 rounded-full py-1.5 pr-4 pl-2 text-xs font-semibold transition-all ${
              scrolled
                ? 'bg-[#E63B19] text-white hover:bg-[#cc2f10]'
                : 'bg-white text-[#111111] hover:bg-white/90'
            }`}
          >
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full transition-transform group-hover:translate-x-0.5 ${
                scrolled ? 'bg-white text-[#E63B19]' : 'bg-[#111111] text-white'
              }`}
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
            Contact Me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full md:hidden ${
              scrolled
                ? 'border border-[#E5E5E2] bg-[#F7F7F5] text-[#111111]'
                : 'border border-white/25 bg-white/10 text-white backdrop-blur-sm'
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Scroll-linked Vermilion progress bar */}
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className={`h-[2px] w-full ${scrolled ? 'bg-[#E63B19]' : 'bg-white/60'}`}
      />

      {mobileOpen && (
        <div className="border-t border-[#EAEAE7] bg-white text-[#111111] shadow-xl md:hidden">
          <div className="flex flex-col px-6 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#F0F0ED] py-3 text-sm font-medium text-[#222222] hover:text-[#E63B19]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={identity.telegramUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex items-center justify-center rounded-full bg-[#E63B19] px-5 py-2.5 text-sm font-semibold text-white"
            >
              Telegram {identity.telegramHandle}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

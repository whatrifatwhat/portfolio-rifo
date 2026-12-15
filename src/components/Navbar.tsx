import { useEffect, useState } from 'react';
import { Menu, X, Terminal, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#projects' },
  { label: 'Journey', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { personal } = portfolioData;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#A9CDB8]/15 bg-[#0a1f1c]/85 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#E4EEEA]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#A9CDB8]/20 bg-[#123B36] text-[#A9CDB8] transition-colors group-hover:border-[#3E8E7E] group-hover:text-[#E4EEEA]">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="font-display text-base">
            {personal.name}
            <span className="text-[#3E8E7E]">.</span>
          </span>
          <span className="hidden rounded-md border border-[#A9CDB8]/15 bg-[#123B36]/70 px-2 py-0.5 font-mono text-[11px] font-normal text-[#A9CDB8] sm:inline-block">
            {personal.handle}
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-sm text-[#A9CDB8]/80 transition-colors hover:bg-[#123B36]/70 hover:text-[#E4EEEA]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={personal.socials.telegram}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#3E8E7E]/60 bg-[#3E8E7E]/20 px-4 py-1.5 text-sm font-medium text-[#E4EEEA] transition-all hover:border-[#A9CDB8]/60 hover:bg-[#3E8E7E]"
          >
            <Send className="h-3.5 w-3.5" />
            {personal.telegramHandle}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#A9CDB8]/20 bg-[#123B36] text-[#E4EEEA] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-[#A9CDB8]/15 bg-[#0a1f1c]/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm text-[#A9CDB8] transition-colors hover:bg-[#123B36] hover:text-[#E4EEEA]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={personal.socials.telegram}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#3E8E7E] px-4 py-2.5 text-sm font-medium text-[#E4EEEA] transition-colors hover:bg-[#3E8E7E]/90"
              >
                <Send className="h-3.5 w-3.5" />
                DM {personal.telegramHandle}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

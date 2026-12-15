import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function Footer() {
  const { personal } = portfolioData;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#A9CDB8]/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <p className="text-xs text-[#A9CDB8]/65">
          © {year} {personal.name} ({personal.handle}). Built with React, TypeScript &amp; Tailwind CSS.
        </p>

        <div className="flex items-center gap-6 text-xs text-[#A9CDB8]/80">
          <a
            href={personal.socials.github}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#E4EEEA]"
          >
            GitHub ({personal.githubHandle})
          </a>
          <a
            href={personal.socials.twitter}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#E4EEEA]"
          >
            X ({personal.handle})
          </a>
          <a
            href={personal.socials.telegram}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#E4EEEA]"
          >
            Telegram ({personal.telegramHandle})
          </a>
          <a
            href="#"
            aria-label="Back to top"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#A9CDB8]/20 text-[#A9CDB8] transition-colors hover:border-[#3E8E7E] hover:text-[#E4EEEA]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

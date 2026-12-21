import { ArrowUp } from 'lucide-react';
import { mediaKitData } from '../data/portfolio';

export function Footer() {
  const { identity } = mediaKitData;

  return (
    <footer className="bg-[#08090A]">
      <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-4 border-x border-[#232629] px-6 py-7 sm:flex-row sm:items-center sm:px-10">
        <div className="space-y-1 font-mono text-[11px] text-[#8B9491]">
          <div>
            © 2026 {identity.name} · {identity.handle}
          </div>
          <div className="text-[#66706D]">
            Source: X Account Analytics (Sep 23 – Dec 21, 2026) · Public profile snapshot Dec 21, 2026
          </div>
        </div>

        <div className="flex items-center gap-5 font-mono text-xs text-[#8B9491]">
          <a
            href={identity.xUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#F2F4F3]"
          >
            X ({identity.handle})
          </a>
          <a
            href={identity.telegramUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#F2F4F3]"
          >
            TG ({identity.telegramHandle})
          </a>
          <a
            href={identity.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#F2F4F3]"
          >
            GitHub
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex h-7 w-7 items-center justify-center border border-[#232629] bg-[#0F1112] text-[#C6CECB] transition-colors hover:border-[#3E8E7E] hover:text-[#F2F4F3]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

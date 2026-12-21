import { ArrowUp } from 'lucide-react';
import { mediaKitData } from '../data/portfolio';

export function Footer() {
  const { identity } = mediaKitData;

  return (
    <footer className="border-t border-[#EAEAE7] bg-white">
      <div className="mx-auto flex max-w-[1180px] flex-col items-start justify-between gap-4 px-5 py-8 sm:flex-row sm:items-center sm:px-8">
        <div className="space-y-1 font-mono text-[11px] text-[#666666]">
          <div className="font-semibold text-[#111111]">
            © 2026 {identity.name} · {identity.handle}
          </div>
          <div className="text-[#888888]">
            Source: X Account Analytics (Sep 23 – Dec 21, 2026) · Public profile snapshot Dec 21, 2026
          </div>
        </div>

        <div className="flex items-center gap-5 font-mono text-xs text-[#555555]">
          <a
            href={identity.xUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#E63B19]"
          >
            X ({identity.handle})
          </a>
          <a
            href={identity.telegramUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#E63B19]"
          >
            TG ({identity.telegramHandle})
          </a>
          <a
            href={identity.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#E63B19]"
          >
            GitHub
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E5E2] bg-[#F8F8F6] text-[#111111] transition-colors hover:border-[#E63B19] hover:text-[#E63B19]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

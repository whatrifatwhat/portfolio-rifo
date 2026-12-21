import { useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { mediaKitData } from '../data/portfolio';

export function Contact() {
  const { identity } = mediaKitData;
  const [copied, setCopied] = useState<string | null>(null);
  const [brand, setBrand] = useState('');
  const [format, setFormat] = useState('Full Post ($100)');
  const [brief, setBrief] = useState('');
  const [copiedBrief, setCopiedBrief] = useState(false);

  const copyValue = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      // Clipboard blocked fallback
    }
  };

  const handleBriefSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const formatted = `Collab Inquiry for ${identity.handle}\nBrand/Product: ${brand}\nFormat: ${format}\nBrief: ${brief}`;
    try {
      await navigator.clipboard.writeText(formatted);
    } catch {
      // Continue to CTA
    }
    setCopiedBrief(true);
  };

  return (
    <section id="contact" className="scroll-mt-20 border-t border-[#EAEAE7] bg-[#F8F8F6] py-16 sm:py-24">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="overflow-hidden rounded-3xl border border-[#EAEAE7] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
          <div className="grid lg:grid-cols-12">
            {/* Left Vermilion Accent Contact Column */}
            <div className="hero-vermilion flex flex-col justify-between p-8 text-white sm:p-10 lg:col-span-5">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white">
                  BOOK A SLOT
                </span>
                <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                  Let&apos;s put your launch in front of 22.1M+ views.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/85">
                  Fastest turnaround via Telegram or X DM. Send your product URL,
                  launch timing, and preferred format.
                </p>
              </div>

              <div className="mt-8 space-y-3">
                <a
                  href={identity.xDmUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl bg-white px-4 py-3.5 text-[#111111] transition-colors hover:bg-white/90"
                >
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#666666]">
                      PRIMARY · X DM
                    </div>
                    <div className="font-mono text-sm font-bold">
                      {identity.handle}
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#E63B19]" />
                </a>

                <div className="flex items-center justify-between rounded-2xl border border-white/25 bg-black/20 px-4 py-3.5 backdrop-blur-sm">
                  <a
                    href={identity.telegramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider text-white/70">
                      FASTEST · TELEGRAM
                    </div>
                    <div className="font-mono text-sm font-semibold text-white">
                      {identity.telegramHandle}
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyValue('tg', identity.telegramHandle)}
                    aria-label="Copy Telegram handle"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-mono text-[11px] font-medium text-white hover:bg-white/25"
                  >
                    {copied === 'tg' ? (
                      <>
                        <Check className="h-3 w-3" />
                        COPIED
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        COPY
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Right Clean White Campaign Brief Builder */}
            <div className="p-8 sm:p-10 lg:col-span-7">
              <div className="mb-6 flex items-center justify-between border-b border-[#EAEAE7] pb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#777777]">
                <span>CAMPAIGN BRIEF GENERATOR</span>
                <span>RESPONSE &lt; 24H</span>
              </div>

              {copiedBrief ? (
                <div className="rounded-2xl border border-[#E63B19]/30 bg-[#FFF5F2] p-6 sm:p-8">
                  <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#E63B19]">
                    <Check className="h-4 w-4" />
                    BRIEF COPIED TO CLIPBOARD
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-[#111111]">
                    Ready to paste in DM
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#555555]">
                    Your campaign summary for <span className="font-semibold text-[#111111]">{brand}</span> ({format}) is copied. Open Telegram or X DM and paste it directly.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={identity.telegramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#E63B19] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#cc2f10]"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Open Telegram
                    </a>
                    <a
                      href={identity.xDmUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E2] bg-white px-5 py-2.5 text-xs font-semibold text-[#111111] hover:border-[#111111]"
                    >
                      Open X DM
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setCopiedBrief(false);
                        setBrand('');
                        setBrief('');
                      }}
                      className="px-3 py-2 font-mono text-xs text-[#777777] hover:text-[#111111]"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBriefSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="brand-input"
                        className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[#666666]"
                      >
                        BRAND / PRODUCT NAME
                      </label>
                      <input
                        id="brand-input"
                        type="text"
                        required
                        value={brand}
                        onChange={(e) => setBrand(e.target.value)}
                        placeholder="e.g. Muse AI / Acme Labs"
                        className="w-full rounded-xl border border-[#E5E5E2] bg-[#F8F8F6] px-4 py-3 text-sm text-[#111111] placeholder-[#999999] outline-none transition-colors focus:border-[#E63B19] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="format-select"
                        className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[#666666]"
                      >
                        FORMAT &amp; TIER
                      </label>
                      <select
                        id="format-select"
                        value={format}
                        onChange={(e) => setFormat(e.target.value)}
                        className="w-full rounded-xl border border-[#E5E5E2] bg-[#F8F8F6] px-4 py-3 font-mono text-xs text-[#111111] outline-none transition-colors focus:border-[#E63B19] focus:bg-white"
                      >
                        <option value="Repost ($20)">Repost — $20</option>
                        <option value="Quote Post ($40)">Quote Post — $40</option>
                        <option value="Full Post ($100)">Full Post — $100</option>
                        <option value="Custom Multi-Post Campaign">Custom Campaign</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="brief-textarea"
                      className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[#666666]"
                    >
                      PRODUCT LINK &amp; LAUNCH NOTES
                    </label>
                    <textarea
                      id="brief-textarea"
                      rows={4}
                      required
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder="Share your website/demo URL, key angle, and preferred posting date..."
                      className="w-full resize-none rounded-xl border border-[#E5E5E2] bg-[#F8F8F6] px-4 py-3 text-sm text-[#111111] placeholder-[#999999] outline-none transition-colors focus:border-[#E63B19] focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#E63B19] py-2 pr-5 pl-2 text-xs font-semibold text-white transition-colors hover:bg-[#cc2f10]"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#E63B19] transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                    Prepare &amp; Copy Brief
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

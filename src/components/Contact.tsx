import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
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
      // Fallback ignored if clipboard blocked
    }
  };

  const handleBriefSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const formatted = `Collab Inquiry for ${identity.handle}\nBrand/Product: ${brand}\nFormat: ${format}\nBrief: ${brief}`;
    try {
      await navigator.clipboard.writeText(formatted);
    } catch {
      // Continue cleanly to Telegram CTA
    }
    setCopiedBrief(true);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-14 border-b border-[#232629] bg-[#08090A]"
    >
      <div className="mx-auto max-w-[1160px] border-x border-[#232629]">
        <div className="grid gap-px bg-[#232629] lg:grid-cols-12">
          {/* Left Direct Channels */}
          <div className="flex flex-col justify-between bg-[#0B0D0E] p-6 sm:p-10 lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#3E8E7E]">
                05 // BOOK A SLOT
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F2F4F3] sm:text-4xl">
                Let&apos;s ship your launch to 22.1M+ feed views.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#8B9491]">
                Fastest turnaround via Telegram or X DM. Send your product URL,
                target launch date, and preferred format.
              </p>
            </div>

            <div className="mt-8 space-y-px border border-[#232629] bg-[#232629]">
              <a
                href={identity.xDmUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between bg-[#F2F4F3] px-4 py-3.5 text-[#08090A] transition-colors hover:bg-[#A9CDB8]"
              >
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#08090A]/70">
                    PRIMARY · X DM
                  </div>
                  <div className="font-mono text-sm font-semibold">
                    {identity.handle}
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <div className="flex items-center justify-between bg-[#08090A] px-4 py-3.5">
                <a
                  href={identity.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1"
                >
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#8B9491]">
                    FASTEST · TELEGRAM
                  </div>
                  <div className="font-mono text-sm font-medium text-[#E4EEEA] hover:text-[#A9CDB8]">
                    {identity.telegramHandle}
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue('tg', identity.telegramHandle)}
                  aria-label="Copy Telegram handle"
                  className="inline-flex items-center gap-1.5 border border-[#232629] bg-[#0F1112] px-2.5 py-1 font-mono text-[11px] text-[#C6CECB] hover:border-[#3E8E7E] hover:text-[#F2F4F3]"
                >
                  {copied === 'tg' ? (
                    <>
                      <Check className="h-3 w-3 text-[#52B788]" />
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

              <a
                href={identity.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between bg-[#08090A] px-4 py-3.5 transition-colors hover:bg-[#0F1112]"
              >
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#8B9491]">
                    CODE · GITHUB
                  </div>
                  <div className="font-mono text-sm text-[#C6CECB]">
                    {identity.githubHandle}
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#8B9491]" />
              </a>
            </div>
          </div>

          {/* Right Quick Campaign Brief Builder */}
          <div className="bg-[#08090A] p-6 sm:p-10 lg:col-span-7">
            <div className="mb-6 flex items-center justify-between border-b border-[#232629] pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#8B9491]">
              <span>CAMPAIGN BRIEF GENERATOR</span>
              <span>RESPONSE &lt; 24H</span>
            </div>

            {copiedBrief ? (
              <div className="border border-[#3E8E7E]/60 bg-[#123B36]/25 p-6 sm:p-8">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-[#A9CDB8]">
                  <Check className="h-4 w-4 text-[#52B788]" />
                  BRIEF COPIED TO CLIPBOARD
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#F2F4F3]">
                  Ready to paste in DM
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#8B9491]">
                  Your campaign summary for <span className="text-[#E4EEEA]">{brand}</span> ({format}) is copied. Open Telegram or X DM and paste it directly.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={identity.telegramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-[#F2F4F3] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#08090A] hover:bg-[#A9CDB8]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Open Telegram
                  </a>
                  <a
                    href={identity.xDmUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-[#232629] bg-[#0F1112] px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-[#E4EEEA] hover:border-[#3E8E7E]"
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
                    className="px-3 py-2 font-mono text-xs text-[#8B9491] hover:text-[#F2F4F3]"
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
                      className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[#8B9491]"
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
                      className="w-full border border-[#232629] bg-[#0B0D0E] px-3.5 py-2.5 text-sm text-[#F2F4F3] placeholder-[#4B5257] outline-none transition-colors focus:border-[#3E8E7E]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="format-select"
                      className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[#8B9491]"
                    >
                      FORMAT &amp; TIER
                    </label>
                    <select
                      id="format-select"
                      value={format}
                      onChange={(e) => setFormat(e.target.value)}
                      className="w-full border border-[#232629] bg-[#0B0D0E] px-3.5 py-2.5 font-mono text-xs text-[#F2F4F3] outline-none transition-colors focus:border-[#3E8E7E]"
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
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[#8B9491]"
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
                    className="w-full resize-none border border-[#232629] bg-[#0B0D0E] px-3.5 py-2.5 text-sm text-[#F2F4F3] placeholder-[#4B5257] outline-none transition-colors focus:border-[#3E8E7E]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#3E8E7E] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#08090A] transition-colors hover:bg-[#A9CDB8]"
                >
                  Prepare &amp; Copy Brief
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

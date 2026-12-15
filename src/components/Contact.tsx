import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function Contact() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [handle, setHandle] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyTelegram = async () => {
    try {
      await navigator.clipboard.writeText(personal.socials.telegram);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.open(personal.socials.telegram, '_blank', 'noreferrer');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="scroll-mt-20 border-t border-[#A9CDB8]/10 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl border border-[#A9CDB8]/20 bg-gradient-to-b from-[#123B36] to-[#0a1f1c] p-8 sm:p-12"
        >
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#3E8E7E]/25 blur-[95px]" />

          <div className="relative grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-widest text-[#A9CDB8]">
                04 / Connect
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#E4EEEA] sm:text-4xl">
                Let&apos;s collab or build something wild.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A9CDB8]/85 sm:text-base">
                Launching an AI tool, looking for a high-signal showcase on X, or
                want to team up on a vibe-code project? Fastest way to reach me is
                Telegram or X DM.
              </p>

              <div className="mt-8 space-y-3">
                <div className="rounded-2xl border border-[#A9CDB8]/20 bg-[#0a1f1c]/55 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#3E8E7E]/25 text-[#A9CDB8]">
                        <Send className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="text-xs text-[#A9CDB8]/75">Telegram (Fastest)</div>
                        <a
                          href={personal.socials.telegram}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono text-sm font-medium text-[#E4EEEA] hover:text-[#A9CDB8]"
                        >
                          {personal.telegramHandle}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyTelegram}
                      aria-label="Copy Telegram link"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#A9CDB8]/20 bg-[#123B36] px-3 py-1.5 text-xs font-medium text-[#E4EEEA] transition-colors hover:border-[#3E8E7E]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#A9CDB8]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <a
                  href={personal.socials.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-[#A9CDB8]/15 bg-[#0a1f1c]/55 p-4 transition-colors hover:border-[#3E8E7E]"
                >
                  <div>
                    <div className="text-xs text-[#A9CDB8]/75">X / Twitter</div>
                    <div className="font-mono text-sm font-medium text-[#E4EEEA]">
                      {personal.handle}
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-[#A9CDB8]" />
                </a>

                <a
                  href={personal.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-[#A9CDB8]/15 bg-[#0a1f1c]/55 p-4 transition-colors hover:border-[#3E8E7E]"
                >
                  <div>
                    <div className="text-xs text-[#A9CDB8]/75">GitHub</div>
                    <div className="font-mono text-sm font-medium text-[#E4EEEA]">
                      github.com/whatrifatwhat
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-[#A9CDB8]" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-[#3E8E7E]/50 bg-[#0a1f1c]/60 p-8 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#3E8E7E]/25 text-[#A9CDB8]">
                    <Check className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-[#E4EEEA]">
                    Pitch ready to send!
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-[#A9CDB8]/80">
                    Thanks, {name || 'there'}. Jump straight into Telegram to send
                    this directly to RiF0, or hook this form up to Formspree/Resend.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={personal.socials.telegram}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-[#E4EEEA] px-5 py-2 text-xs font-semibold text-[#123B36] transition-colors hover:bg-[#A9CDB8]"
                    >
                      Open Telegram ({personal.telegramHandle})
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setHandle('');
                        setMessage('');
                      }}
                      className="rounded-full border border-[#A9CDB8]/25 px-5 py-2 text-xs font-medium text-[#A9CDB8] hover:border-[#3E8E7E] hover:text-[#E4EEEA]"
                    >
                      Write another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-medium text-[#A9CDB8]"
                      >
                        Your Name / Brand
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Nova AI"
                        className="w-full rounded-xl border border-[#A9CDB8]/20 bg-[#0a1f1c]/70 px-4 py-3 text-sm text-[#E4EEEA] placeholder-[#A9CDB8]/40 outline-none transition-colors focus:border-[#3E8E7E]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-handle"
                        className="mb-1.5 block text-xs font-medium text-[#A9CDB8]"
                      >
                        X Handle / Telegram / Email
                      </label>
                      <input
                        id="contact-handle"
                        type="text"
                        required
                        value={handle}
                        onChange={(e) => setHandle(e.target.value)}
                        placeholder="@yourhandle"
                        className="w-full rounded-xl border border-[#A9CDB8]/20 bg-[#0a1f1c]/70 px-4 py-3 text-sm text-[#E4EEEA] placeholder-[#A9CDB8]/40 outline-none transition-colors focus:border-[#3E8E7E]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-medium text-[#A9CDB8]"
                    >
                      What are we building or promoting?
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your product link, collab idea, or build details..."
                      className="w-full resize-none rounded-xl border border-[#A9CDB8]/20 bg-[#0a1f1c]/70 px-4 py-3 text-sm text-[#E4EEEA] placeholder-[#A9CDB8]/40 outline-none transition-colors focus:border-[#3E8E7E]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#3E8E7E] px-6 py-3.5 text-sm font-semibold text-[#E4EEEA] transition-all hover:bg-[#3E8E7E]/85 sm:w-auto"
                  >
                    Send Message
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

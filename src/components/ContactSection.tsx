import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email, and message before sending.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubmitted(true);

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-24 bg-white border-t border-slate-200/80"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left column: direct contact details */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-slate-500 tabular-nums mb-2">
              04 · Get in Touch
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#172554]">
              Contact Me
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-md">
              Feel free to reach out for collaborations, academic projects, or
              opportunities in data analytics and frontend development.
            </p>

            <div className="mt-8 space-y-6 border-t border-slate-200 pt-7">
              <div>
                <p className="text-xs font-medium text-slate-500 mb-1.5">Email</p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#172554] hover:text-[#1e3a8a] transition-colors break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#172554] rounded-sm"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-[#f5f6fa] px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-slate-300 hover:text-[#172554] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#172554]"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-slate-500 mb-1.5">LinkedIn</p>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#172554] hover:text-[#1e3a8a] transition-colors break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#172554] rounded-sm"
                >
                  <span>{PROFILE.linkedinHandle}</span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right column: validated message composer */}
          <div className="lg:col-span-7 rounded-2xl bg-[#f5f6fa] border border-slate-200/80 p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-[#172554] mb-1">
              Send a Message
            </h3>
            <p className="text-sm text-slate-600 mb-6">
              Draft your message below to open it directly in your email app.
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="Enter your name"
                    className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#172554] focus:outline-none focus:ring-2 focus:ring-[#172554]/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(event) => {
                      setSenderEmail(event.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#172554] focus:outline-none focus:ring-2 focus:ring-[#172554]/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(event) => {
                    setMessage(event.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Write a brief note about your project or inquiry..."
                  className="w-full resize-none rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#172554] focus:outline-none focus:ring-2 focus:ring-[#172554]/20"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-red-700">
                  {error}
                </p>
              )}

              {submitted && !error && (
                <p role="status" className="text-xs font-medium text-emerald-800">
                  Email draft opened for {PROFILE.email}. If your mail client did not launch, copy the email address on the left.
                </p>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-lg bg-[#172554] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e3a8a] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#172554] focus-visible:ring-offset-2"
                >
                  Open Email Draft
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

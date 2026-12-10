"use client";

import { useState } from "react";
import { profile } from "@/data/profile";

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-24"
    >
      <div className="glass-card rounded-2xl p-6 sm:p-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#ff8a4c]">
          Signal
        </p>
        <h2
          id="contact-heading"
          className="mt-2 font-display text-2xl font-bold text-[#e8eaf6] sm:text-3xl"
        >
          Contact
        </h2>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[var(--color-space-border)] bg-white/5 p-4">
            <p className="font-mono text-xs uppercase text-[#a5acc9]">Email</p>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="break-all text-sm font-medium text-[#22d3ee] hover:underline"
              >
                {profile.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address to clipboard"
                className="rounded-full border border-[var(--color-space-border)] bg-white/5 px-3 py-1 font-mono text-xs text-[#e8eaf6] transition hover:border-[#22d3ee]/60 hover:text-[#22d3ee]"
              >
                {copied ? "Copied" : "Copy Email"}
              </button>
            </div>
            <span className="sr-only" aria-live="polite">
              {copied ? "Email copied to clipboard." : ""}
            </span>
          </div>

          <div className="rounded-xl border border-[var(--color-space-border)] bg-white/5 p-4">
            <p className="font-mono text-xs uppercase text-[#a5acc9]">Phone</p>
            <a
              href={`tel:${profile.phone.replace(/\s+/g, "")}`}
              className="mt-2 inline-block text-sm font-medium text-[#e8eaf6] hover:text-[#22d3ee] hover:underline"
            >
              {profile.phone}
            </a>
          </div>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-[var(--color-space-border)] bg-white/5 p-4 transition hover:border-[#22d3ee]/50"
          >
            <p className="font-mono text-xs uppercase text-[#a5acc9]">
              LinkedIn
            </p>
            <p className="mt-2 text-sm font-medium text-[#e8eaf6]">
              abhishek-00rajpurohit ↗
            </p>
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-[var(--color-space-border)] bg-white/5 p-4 transition hover:border-[#22d3ee]/50"
          >
            <p className="font-mono text-xs uppercase text-[#a5acc9]">GitHub</p>
            <p className="mt-2 text-sm font-medium text-[#e8eaf6]">
              github.com/7abhi0 ↗
            </p>
          </a>
        </div>
      </div>
    </section>
  );
}

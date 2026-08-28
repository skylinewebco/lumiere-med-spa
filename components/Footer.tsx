"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV_LINKS, SERVICES, SITE } from "@/lib/data";
import {
  InstagramIcon,
  FacebookIcon,
  TikTokIcon,
  PinIcon,
  PhoneIcon,
  MailIcon,
  ArrowRight,
} from "./Icons";

export function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setDone(true);
    setEmail("");
    setTimeout(() => setDone(false), 3500);
  };

  return (
    <footer className="bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-accent font-serif text-accent">
                L
              </span>
              <span className="font-serif text-2xl text-body">Lumière</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-dim">
              {SITE.tagline} Physician-led aesthetic care in the heart of Scottsdale.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={SITE.social.instagram}
                aria-label="Instagram"
                target="_blank"
                rel="noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-dim transition-colors hover:border-accent hover:text-accent"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a
                href={SITE.social.facebook}
                aria-label="Facebook"
                target="_blank"
                rel="noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-dim transition-colors hover:border-accent hover:text-accent"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a
                href={SITE.social.tiktok}
                aria-label="TikTok"
                target="_blank"
                rel="noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-dim transition-colors hover:border-accent hover:text-accent"
              >
                <TikTokIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-luxe text-faint">Explore</h4>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-dim transition-colors hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/book" className="text-dim transition-colors hover:text-accent">
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-luxe text-faint">Treatments</h4>
            <ul className="mt-5 space-y-3 text-sm">
              {SERVICES.slice(0, 5).map((s) => (
                <li key={s.slug}>
                  <Link
                    href="/services"
                    className="text-dim transition-colors hover:text-accent"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter + contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-luxe text-faint">
              Stay in the glow
            </h4>
            <p className="mt-5 text-sm text-dim">
              Seasonal offers and skincare notes, never spam.
            </p>
            <form onSubmit={submit} className="mt-4">
              <div className="flex overflow-hidden rounded-full border border-line bg-elevated">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  aria-label="Email address"
                  className="w-full bg-transparent px-4 py-3 text-sm text-body outline-none placeholder:text-faint"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="grid w-12 place-items-center bg-[var(--accent)] text-[var(--accent-contrast)]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              {done && (
                <p className="mt-2 text-xs text-accent">Thank you — you're on the list.</p>
              )}
            </form>

            <div className="mt-6 space-y-2 text-sm text-dim">
              <p className="flex items-start gap-2">
                <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>
                  {SITE.address}, {SITE.city}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <PhoneIcon className="h-4 w-4 text-accent" />
                <a href={SITE.phoneHref} className="hover:text-accent">
                  {SITE.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MailIcon className="h-4 w-4 text-accent" />
                <a href={`mailto:${SITE.email}`} className="hover:text-accent">
                  {SITE.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-xs text-faint sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/sign-in" className="hover:text-accent">
              Sign In
            </Link>
            <Link href="/sign-up" className="hover:text-accent">
              Sign Up
            </Link>
            <span>Privacy</span>
            <span>Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS, SITE } from "@/lib/data";
import { ThemeToggle } from "./ThemeToggle";
import { MenuIcon, CloseIcon } from "./Icons";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change and lock body scroll while open.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-md shadow-[0_6px_30px_-18px_var(--shadow)]"
          : ""
      }`}
      style={{
        backgroundColor: scrolled ? "color-mix(in srgb, var(--bg) 82%, transparent)" : "transparent",
      }}
    >
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-500 sm:px-8 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-2" aria-label={SITE.name}>
          <span className="grid h-9 w-9 place-items-center rounded-full border border-accent text-accent font-serif text-lg">
            L
          </span>
          <span className="font-serif text-xl tracking-tight text-body sm:text-2xl">
            Lumière
            <span className="ml-1 hidden text-sm font-light tracking-luxe text-faint sm:inline">
              MED SPA
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="group relative text-sm font-medium text-dim transition-colors hover:text-body"
              >
                <span className={active ? "text-body" : ""}>{link.label}</span>
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-accent transition-all duration-300 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* Right cluster */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/book"
            className="btn-primary hidden rounded-full px-5 py-2.5 text-sm font-medium sm:inline-block"
          >
            Book Now
          </Link>
          <ThemeToggle />
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-elevated text-body lg:hidden"
          >
            {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile slide-in menu */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="fixed right-0 top-0 z-40 flex h-[100dvh] w-[82%] max-w-sm flex-col gap-2 bg-elevated px-7 pb-10 pt-24 shadow-2xl lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 260 }}
            >
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    className={`block border-b border-line py-4 font-serif text-2xl ${
                      pathname === link.href ? "text-accent" : "text-body"
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <Link
                href="/book"
                className="btn-primary mt-6 rounded-full px-6 py-3.5 text-center text-base font-medium"
              >
                Book Appointment
              </Link>
              <div className="mt-6 flex flex-col gap-1 text-sm text-dim">
                <a href={SITE.phoneHref} className="hover:text-accent">
                  {SITE.phone}
                </a>
                <a href={`mailto:${SITE.email}`} className="hover:text-accent">
                  {SITE.email}
                </a>
              </div>
              <div className="mt-auto flex gap-4 pt-6">
                <Link href="/sign-in" className="text-sm text-dim hover:text-accent">
                  Sign In
                </Link>
                <Link href="/sign-up" className="text-sm text-dim hover:text-accent">
                  Sign Up
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

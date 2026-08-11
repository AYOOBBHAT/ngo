"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/Button";
import { navLinks, services } from "@/content/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);
  const [mobileWorkOpen, setMobileWorkOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const workMenuId = useId();
  const workRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    function onPointerDown(e: MouseEvent) {
      if (workRef.current && !workRef.current.contains(e.target as Node)) {
        setWorkOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setWorkOpen(false);
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`border-b transition-[background,border-color,backdrop-filter,box-shadow] duration-300 ${
          scrolled || open
            ? "border-border bg-background/75 shadow-[var(--shadow-sm)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <nav
          className="container-site flex h-16 items-center justify-between gap-4 lg:h-[4.25rem]"
          aria-label="Primary"
        >
          <Logo compact />

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              if ("children" in link && link.children) {
                return (
                  <li key={link.href} className="relative" ref={workRef}>
                    <button
                      type="button"
                      className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm text-muted transition-colors hover:text-foreground"
                      aria-expanded={workOpen}
                      aria-haspopup="true"
                      aria-controls={workMenuId}
                      onClick={() => setWorkOpen((v) => !v)}
                      onMouseEnter={() => setWorkOpen(true)}
                    >
                      {link.label}
                      <svg
                        viewBox="0 0 12 12"
                        className={`h-3 w-3 transition-transform duration-200 ${
                          workOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden
                      >
                        <path
                          d="M2.5 4.5 6 8l3.5-3.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    <AnimatePresence>
                      {workOpen ? (
                        <motion.div
                          id={workMenuId}
                          role="menu"
                          aria-label="Our Work"
                          className="absolute left-0 top-full z-50 pt-2"
                          initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={reduceMotion ? undefined : { opacity: 0, y: 6 }}
                          transition={{ duration: 0.18 }}
                          onMouseLeave={() => setWorkOpen(false)}
                        >
                          <div className="min-w-[18rem] overflow-hidden rounded-2xl border border-border bg-surface/95 p-2 shadow-[var(--shadow-md)] backdrop-blur-xl">
                            <Link
                              href={link.href}
                              role="menuitem"
                              className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent-soft/70"
                              onClick={() => setWorkOpen(false)}
                            >
                              All areas of support
                            </Link>
                            <div className="my-1 h-px bg-border" />
                            {link.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                role="menuitem"
                                className="block rounded-xl px-3.5 py-2.5 text-sm text-muted transition-colors hover:bg-accent-soft/70 hover:text-foreground"
                                onClick={() => setWorkOpen(false)}
                              >
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </li>
                );
              }

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="rounded-full px-3.5 py-2 text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:block">
            <Button href="/#donate" size="sm">
              Support Our Work
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface/80 text-foreground lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close" : "Menu"}</span>
            <span className="relative block h-3.5 w-4" aria-hidden>
              <span
                className={`absolute left-0 top-0 h-0.5 w-full rounded-full bg-current transition-transform duration-300 ${
                  open ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[6px] h-0.5 w-full rounded-full bg-current transition-opacity duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 top-[12px] h-0.5 w-full rounded-full bg-current transition-transform duration-300 ${
                  open ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border bg-background/95 backdrop-blur-xl lg:hidden"
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="container-site flex flex-col gap-1 py-4">
              {navLinks.map((link) => {
                if ("children" in link && link.children) {
                  return (
                    <li key={link.href}>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-base text-foreground transition-colors hover:bg-accent-soft/70"
                        aria-expanded={mobileWorkOpen}
                        onClick={() => setMobileWorkOpen((v) => !v)}
                      >
                        {link.label}
                        <span aria-hidden className="text-muted">
                          {mobileWorkOpen ? "−" : "+"}
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {mobileWorkOpen ? (
                          <motion.ul
                            className="mb-1 ml-2 space-y-0.5 border-l border-border pl-3"
                            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <li>
                              <Link
                                href={link.href}
                                className="block rounded-xl px-3 py-2.5 text-sm font-medium text-foreground hover:bg-accent-soft/60"
                                onClick={() => setOpen(false)}
                              >
                                All areas of support
                              </Link>
                            </li>
                            {services.map((service) => (
                              <li key={service.id}>
                                <Link
                                  href={service.href}
                                  className="block rounded-xl px-3 py-2.5 text-sm text-muted hover:bg-accent-soft/60 hover:text-foreground"
                                  onClick={() => setOpen(false)}
                                >
                                  {service.navLabel}
                                </Link>
                              </li>
                            ))}
                          </motion.ul>
                        ) : null}
                      </AnimatePresence>
                    </li>
                  );
                }

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="block rounded-2xl px-4 py-3 text-base text-foreground transition-colors hover:bg-accent-soft/70"
                      onClick={() => setOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
              <li className="pt-2">
                <Button
                  href="/#donate"
                  className="w-full"
                  onClick={() => setOpen(false)}
                >
                  Support Our Work
                </Button>
              </li>
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

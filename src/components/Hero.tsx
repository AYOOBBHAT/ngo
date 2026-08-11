"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { org, services } from "@/content/site";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative overflow-hidden grain pt-24 pb-10 md:pt-28 md:pb-12 lg:pb-14"
      aria-labelledby="hero-heading"
    >
      <div className="container-site">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 xl:gap-16">
          <div className="max-w-xl">
            <AnimatedText
              as="p"
              className="eyebrow mb-5"
              delay={reduceMotion ? 0 : 0.05}
            >
              {org.name}
            </AnimatedText>

            <AnimatedText
              as="h1"
              id="hero-heading"
              className="font-display text-[2.35rem] leading-[1.1] tracking-[-0.03em] text-foreground sm:text-[2.75rem] lg:text-[3.35rem] xl:text-[3.5rem]"
              delay={reduceMotion ? 0 : 0.12}
            >
              Healthcare, education and support{" "}
              <span className="text-accent">
                for families who need it most.
              </span>
            </AnimatedText>

            <AnimatedText
              as="p"
              className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg"
              delay={reduceMotion ? 0 : 0.22}
            >
              A charitable trust in Kupwara, Jammu &amp; Kashmir — helping
              widows and single-parent families, persons with disabilities,
              children in education, cancer patients and families facing
              marriage-related hardship.
            </AnimatedText>

            <AnimatedText
              as="div"
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
              delay={reduceMotion ? 0 : 0.3}
            >
              <Button href="/#our-work" size="lg">
                Our Areas of Support
              </Button>
              <Button href="/#donate" variant="secondary" size="lg">
                Support Our Work
              </Button>
            </AnimatedText>

            <AnimatedText
              as="div"
              className="mt-8"
              delay={reduceMotion ? 0 : 0.38}
            >
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted-soft">
                How we help
              </p>
              <ul className="flex flex-wrap gap-2">
                {services.map((service) => (
                  <li key={service.id}>
                    <Link
                      href={service.href}
                      className="inline-flex rounded-full border border-border bg-surface/80 px-3 py-1.5 text-xs text-muted transition-colors hover:border-accent/25 hover:bg-accent-soft/60 hover:text-foreground"
                    >
                      {service.navLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </AnimatedText>
          </div>

          <motion.div
            className="relative"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: reduceMotion ? 0 : 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border shadow-[var(--shadow-md)] sm:aspect-[5/6] lg:aspect-[4/5]">
              <Image
                src="/images/featured-support.jpg"
                alt="Community support and care — replace with foundation photography"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
                aria-hidden
              />
              <p className="absolute bottom-5 left-5 right-5 text-sm text-white/90 sm:bottom-6 sm:left-6 sm:right-6">
                Serving communities in Kupwara, Jammu &amp; Kashmir
              </p>
            </div>
            <div
              className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-accent-soft/50 blur-2xl"
              aria-hidden
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

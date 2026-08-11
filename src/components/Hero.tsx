"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { org } from "@/content/site";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative overflow-hidden grain pt-24 pb-14 md:pt-28 md:pb-20 lg:pb-24"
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
              className="font-display text-[2.6rem] leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.5rem] xl:text-[3.75rem]"
              delay={reduceMotion ? 0 : 0.12}
            >
              Compassion in action.
              <span className="mt-1 block text-accent">
                Healthcare with purpose.
              </span>
            </AnimatedText>

            <AnimatedText
              as="p"
              className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg"
              delay={reduceMotion ? 0 : 0.22}
            >
              Syeda Memorial Charitable Health Foundation is a charitable trust
              based in Kupwara, Jammu &amp; Kashmir — committed to serving
              communities and advancing healthcare initiatives with dignity and
              care.
            </AnimatedText>

            <AnimatedText
              as="div"
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
              delay={reduceMotion ? 0 : 0.32}
            >
              <Button href="/#get-involved" size="lg">
                Support Our Work
              </Button>
              <Button href="/#about" variant="secondary" size="lg">
                Learn About Us
              </Button>
            </AnimatedText>

            <AnimatedText
              as="p"
              className="mt-8 inline-flex items-center gap-2 text-sm text-muted"
              delay={reduceMotion ? 0 : 0.4}
            >
              <span
                className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
                aria-hidden
              />
              Serving communities in Kupwara, Jammu &amp; Kashmir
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
                src="/images/hero.jpg"
                alt="Healthcare professional providing compassionate care — replace with foundation photography"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"
                aria-hidden
              />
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

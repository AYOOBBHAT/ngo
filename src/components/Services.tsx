"use client";

import Image from "next/image";
import Link from "next/link";
import { SectionReveal } from "@/components/motion/SectionReveal";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/motion/AnimatedText";
import { org, services } from "@/content/site";

export function Services() {
  return (
    <SectionReveal
      as="section"
      id="our-work"
      className="scroll-mt-24 bg-background-soft/45 py-16 md:py-24"
      aria-labelledby="services-heading"
    >
      <div className="container-site">
        <div className="max-w-3xl">
          <p className="eyebrow mb-4">Our areas of support</p>
          <h2
            id="services-heading"
            className="font-display text-4xl tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
          >
            Support where it matters most.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {org.name} works to support individuals and families facing
            difficult circumstances through focused assistance in healthcare,
            education, disability support and social welfare.
          </p>
        </div>

        <div className="mt-12 max-w-2xl border-l-2 border-accent/30 pl-5 md:mt-14 md:pl-6">
          <h3 className="font-display text-2xl tracking-tight text-foreground sm:text-3xl lg:text-[2.35rem] lg:leading-[1.2]">
            Every family deserves a chance to move forward.
          </h3>
          <p className="mt-3 text-base leading-relaxed text-muted">
            From supporting children in education to standing beside families,
            persons with disabilities and cancer patients during difficult
            times, our work focuses on practical assistance and human dignity.
          </p>
        </div>

        <StaggerChildren className="mt-12 grid gap-5 md:mt-14 md:grid-cols-12 md:gap-6">
          {services.map((service, index) => {
            const layout = getCardLayout(index);
            return (
              <StaggerItem
                key={service.id}
                className={`${layout.className} h-full`}
              >
                <ServiceCard service={service} tall={layout.tall} />
              </StaggerItem>
            );
          })}
        </StaggerChildren>
      </div>
    </SectionReveal>
  );
}

function getCardLayout(index: number) {
  const layouts = [
    { className: "md:col-span-7", tall: true },
    { className: "md:col-span-5", tall: true },
    { className: "md:col-span-4", tall: false },
    { className: "md:col-span-4", tall: false },
    { className: "md:col-span-4", tall: false },
  ];
  return layouts[index] ?? { className: "md:col-span-4", tall: false };
}

type Service = (typeof services)[number];

function ServiceCard({
  service,
  tall,
}: {
  service: Service;
  tall: boolean;
}) {
  return (
    <Link
      href={service.href}
      className="group relative block h-full overflow-hidden rounded-[1.75rem] border border-border bg-surface shadow-[var(--shadow-sm)] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-accent/20 hover:shadow-[var(--shadow-md)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:rounded-[2rem]"
    >
      <div
        className={`relative overflow-hidden ${
          tall ? "aspect-[4/3] sm:aspect-[5/4]" : "aspect-[5/4]"
        }`}
      >
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          loading="lazy"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent"
          aria-hidden
        />
        <span className="absolute left-5 top-5 font-display text-3xl text-white/90 sm:left-6 sm:top-6 sm:text-4xl">
          {service.number}
        </span>
      </div>

      <div className="flex items-end justify-between gap-4 p-5 sm:p-6 md:p-7">
        <div className="min-w-0">
          <h3 className="font-display text-xl tracking-tight text-foreground transition-transform duration-500 group-hover:translate-x-0.5 sm:text-2xl">
            {service.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted line-clamp-3">
            {service.description}
          </p>
        </div>
        <span
          className="flex h-10 w-10 shrink-0 translate-x-1 items-center justify-center rounded-full border border-border bg-background text-accent opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
          aria-hidden
        >
          →
        </span>
      </div>
    </Link>
  );
}

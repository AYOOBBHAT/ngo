import Image from "next/image";
import { SectionReveal } from "@/components/motion/SectionReveal";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/motion/AnimatedText";
import { impactPlaceholders } from "@/content/site";

export function Impact() {
  return (
    <SectionReveal
      as="section"
      id="impact"
      className="scroll-mt-24 bg-background-soft/50 py-16 md:py-24"
      aria-labelledby="impact-heading"
    >
      <div className="container-site">
        <div className="max-w-2xl">
          <p className="eyebrow mb-4">Community</p>
          <h2
            id="impact-heading"
            className="font-display text-4xl tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
          >
            Small acts can create lasting change.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            Impact figures will appear here when the foundation supplies
            verified numbers. Until then, these spaces remain editable content
            placeholders — never published as real statistics.
          </p>
        </div>

        <StaggerChildren className="mt-12 grid gap-5 md:mt-14 md:grid-cols-3">
          {impactPlaceholders.map((card) => (
            <StaggerItem key={card.id}>
              <article className="overflow-hidden rounded-[1.75rem] border border-border bg-surface shadow-[var(--shadow-sm)]">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 md:p-7">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-muted">
                    {card.label}
                  </h3>
                  <div
                    className="cms-placeholder mt-4"
                    data-cms-placeholder="true"
                    data-placeholder-id={card.id}
                  >
                    <p className="font-display text-2xl tracking-tight text-accent/80">
                      {card.value}
                    </p>
                    <p className="mt-2 text-xs text-muted-soft">{card.hint}</p>
                    <p className="mt-3 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-accent/60">
                      CMS placeholder — not live data
                    </p>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </SectionReveal>
  );
}

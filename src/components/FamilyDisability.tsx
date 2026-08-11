import Image from "next/image";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { Button } from "@/components/ui/Button";

export function FamilyDisability() {
  return (
    <SectionReveal
      as="section"
      id="service-widows"
      className="scroll-mt-24 py-16 md:py-24"
      aria-labelledby="family-heading"
    >
      <div className="container-site">
        <div className="mb-12 max-w-2xl md:mb-14">
          <p className="eyebrow mb-4">Family &amp; disability support</p>
          <h2
            id="family-heading"
            className="font-display text-4xl tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
          >
            Dignity for families. Opportunity for every person.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <article className="overflow-hidden rounded-[2rem] border border-border bg-surface shadow-[var(--shadow-sm)]">
            <div className="relative aspect-[16/10]">
              <Image
                src="/images/family-detail.jpg"
                alt="People together in a warm community setting — replace with foundation photography"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="p-7 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                01 — Widows &amp; single-parent families
              </p>
              <h3 className="mt-3 font-display text-2xl tracking-tight text-foreground">
                Support for Widows &amp; Single-Parent Families
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
                Providing assistance and support to widows and single-parent
                families facing financial and social challenges.
              </p>
            </div>
          </article>

          <article
            id="service-disability"
            className="scroll-mt-24 overflow-hidden rounded-[2rem] border border-border bg-surface shadow-[var(--shadow-sm)]"
          >
            <div className="relative aspect-[16/10]">
              <Image
                src="/images/service-disability.jpg"
                alt="Inclusive community participation — replace with foundation photography"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="p-7 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                02 — Persons with disabilities
              </p>
              <h3 className="mt-3 font-display text-2xl tracking-tight text-foreground">
                Support for Persons with Disabilities
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
                Supporting persons with disabilities with assistance aimed at
                helping them live with greater dignity, opportunity and
                independence.
              </p>
            </div>
          </article>
        </div>

        <div className="mt-8">
          <Button href="/#get-support" variant="outline">
            Contact us about family support
          </Button>
        </div>
      </div>
    </SectionReveal>
  );
}

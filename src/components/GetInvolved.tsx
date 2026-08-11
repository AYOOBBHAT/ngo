import { SectionReveal } from "@/components/motion/SectionReveal";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/motion/AnimatedText";
import { Button } from "@/components/ui/Button";
import { involveCards } from "@/content/site";

export function GetInvolved() {
  return (
    <SectionReveal
      as="section"
      id="get-involved"
      className="scroll-mt-24 py-16 md:py-24"
      aria-labelledby="involve-heading"
    >
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-4">Get involved</p>
          <h2
            id="involve-heading"
            className="font-display text-4xl tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]"
          >
            Be part of something that matters.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            Whether you give, volunteer, or partner with us — your support helps
            the foundation serve with compassion.
          </p>
        </div>

        <StaggerChildren className="mt-12 grid gap-5 md:mt-14 md:grid-cols-3">
          {involveCards.map((card) => (
            <StaggerItem key={card.id}>
              <article className="flex h-full flex-col rounded-[1.75rem] border border-border bg-surface p-7 shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/20 hover:shadow-[var(--shadow-md)] md:p-8">
                <h3 className="font-display text-2xl tracking-tight text-foreground">
                  {card.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
                  {card.description}
                </p>
                <div className="mt-8">
                  <Button href={card.href} variant="outline" className="w-full sm:w-auto">
                    {card.cta}
                  </Button>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </SectionReveal>
  );
}

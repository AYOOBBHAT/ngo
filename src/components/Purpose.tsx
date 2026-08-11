import { SectionReveal } from "@/components/motion/SectionReveal";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/motion/AnimatedText";
import { purposeAreas } from "@/content/site";

export function Purpose() {
  return (
    <SectionReveal
      as="section"
      id="purpose"
      className="scroll-mt-24 bg-background-soft/60 py-16 md:py-24"
      aria-labelledby="purpose-heading"
    >
      <div className="container-site">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-4">Our purpose</p>
          <h2
            id="purpose-heading"
            className="font-display text-4xl tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]"
          >
            Better health begins with people.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            The foundation focuses on charitable healthcare and community
            wellbeing — broad areas of commitment that guide how we serve. Exact
            programme details will be published here once confirmed by the
            organisation.
          </p>
        </div>

        <StaggerChildren className="mt-12 grid gap-5 md:mt-16 md:grid-cols-3 md:gap-6">
          {purposeAreas.map((area) => (
            <StaggerItem key={area.number}>
              <article className="group flex h-full flex-col rounded-[1.75rem] border border-border bg-surface p-7 shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-md)] md:p-8">
                <span className="font-display text-3xl text-accent/70 transition-colors group-hover:text-accent">
                  {area.number}
                </span>
                <h3 className="mt-8 font-display text-2xl tracking-tight text-foreground">
                  {area.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
                  {area.description}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </SectionReveal>
  );
}

import { SectionReveal } from "@/components/motion/SectionReveal";
import { trustPoints } from "@/content/site";

export function TrustStrip() {
  return (
    <SectionReveal as="section" aria-label="Credibility" className="pb-6 md:pb-8">
      <div className="container-site">
        <div className="rounded-[1.75rem] border border-border bg-surface/80 px-6 py-8 shadow-[var(--shadow-sm)] sm:px-8 md:px-10 md:py-10">
          <p className="max-w-xl font-display text-2xl tracking-tight text-foreground sm:text-[1.75rem]">
            Healthcare, education and support for families who need it most.
          </p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {trustPoints.map((point) => (
              <li key={point.title} className="border-t border-border pt-4">
                <h3 className="text-sm font-semibold text-foreground">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {point.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionReveal>
  );
}

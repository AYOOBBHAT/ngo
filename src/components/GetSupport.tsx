import { SectionReveal } from "@/components/motion/SectionReveal";
import { Button } from "@/components/ui/Button";

export function GetSupport() {
  return (
    <SectionReveal
      as="section"
      id="get-support"
      className="scroll-mt-24 py-16 md:py-20"
      aria-labelledby="get-support-heading"
    >
      <div className="container-site">
        <div className="rounded-[2rem] border border-border bg-accent-soft/50 px-7 py-10 text-center shadow-[var(--shadow-sm)] sm:px-10 md:px-16 md:py-14">
          <p className="eyebrow mb-4">Assistance</p>
          <h2
            id="get-support-heading"
            className="font-display text-3xl tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]"
          >
            Need support?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            If you or your family are facing circumstances where assistance may
            be available through our areas of support, get in touch with the
            foundation.
          </p>
          <p className="mx-auto mt-4 max-w-xl text-sm text-muted-soft">
            Eligibility and assistance are subject to the foundation&apos;s
            assessment and available resources.
          </p>
          <div className="mt-8">
            <Button href="/#contact" size="lg">
              Contact the Foundation
            </Button>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}

import Image from "next/image";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { Button } from "@/components/ui/Button";

export function MarriageAssistance() {
  return (
    <SectionReveal
      as="section"
      id="service-marriage"
      className="scroll-mt-24 bg-background-soft/40 py-16 md:py-24"
      aria-labelledby="marriage-heading"
    >
      <div className="container-site">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div className="relative overflow-hidden rounded-[2rem] border border-border shadow-[var(--shadow-md)]">
            <div className="relative aspect-[5/4]">
              <Image
                src="/images/service-marriage.jpg"
                alt="Culturally respectful celebration imagery — replace with foundation photography"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div>
            <p className="eyebrow mb-4">Marriage assistance</p>
            <h2
              id="marriage-heading"
              className="font-display text-4xl tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
            >
              Marriage Assistance for Underprivileged Girls
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">
              Supporting underprivileged girls and their families with marriage
              assistance when they face financial difficulties — offered with
              care, respect and cultural sensitivity.
            </p>
            <p className="mt-4 text-sm text-muted-soft">
              Assistance is subject to the foundation&apos;s assessment and
              available resources.
            </p>
            <div className="mt-8">
              <Button href="/#get-support" size="lg">
                Enquire about support
              </Button>
            </div>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}

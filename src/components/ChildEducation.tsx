import Image from "next/image";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { Button } from "@/components/ui/Button";

export function ChildEducation() {
  return (
    <SectionReveal
      as="section"
      id="service-education"
      className="scroll-mt-24 bg-background-soft/50 py-16 md:py-24"
      aria-labelledby="education-heading"
    >
      <div className="container-site">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="eyebrow mb-4">Child education</p>
            <h2
              id="education-heading"
              className="font-display text-4xl tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
            >
              Learning should not stop when life gets hard.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">
              Child Education Support helps children from families in need
              access educational opportunities and continue their learning
              journey — so a difficult season does not close the door on their
              future.
            </p>
            <div className="mt-8">
              <Button href="/#get-support" variant="outline" size="lg">
                Learn about education support
              </Button>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-border shadow-[var(--shadow-md)]">
            <div className="relative aspect-[5/4]">
              <Image
                src="/images/education-detail.jpg"
                alt="Books and learning materials in an educational setting — replace with foundation photography"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}

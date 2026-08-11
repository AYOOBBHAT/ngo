import Image from "next/image";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { Button } from "@/components/ui/Button";

const focusAreas = [
  "Healthcare support",
  "Education support",
  "Family support",
  "Disability support",
  "Social assistance",
] as const;

export function FeaturedService() {
  return (
    <SectionReveal
      as="section"
      className="pb-8 md:pb-12"
      aria-labelledby="featured-heading"
    >
      <div className="container-site">
        <div className="overflow-hidden rounded-[2rem] border border-border bg-surface shadow-[var(--shadow-sm)] md:rounded-[2.25rem]">
          <div className="grid items-stretch lg:grid-cols-2">
            <div className="relative min-h-[20rem] lg:min-h-[32rem]">
              <Image
                src="/images/featured-support.jpg"
                alt="People supporting one another in community — replace with foundation photography"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-center p-8 sm:p-10 md:p-12 lg:p-14">
              <p className="eyebrow mb-4">Standing with you</p>
              <h2
                id="featured-heading"
                className="font-display text-3xl tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
              >
                Standing beside people through life&apos;s difficult moments.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted">
                Our areas of support are designed around real needs — offering
                practical assistance with dignity when families and individuals
                face hardship.
              </p>

              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {focusAreas.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-foreground"
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Button href="/#get-support" size="lg">
                  Get Support
                </Button>
                <Button href="/#donate" variant="secondary" size="lg">
                  Support Our Work
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}

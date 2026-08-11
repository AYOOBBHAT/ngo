import Image from "next/image";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { Button } from "@/components/ui/Button";

export function Healthcare() {
  return (
    <SectionReveal
      as="section"
      id="healthcare"
      className="scroll-mt-24 py-16 md:py-24"
      aria-labelledby="healthcare-heading"
    >
      <div className="container-site">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="relative order-2 overflow-hidden rounded-[2rem] border border-border shadow-[var(--shadow-md)] lg:order-1">
            <div className="relative aspect-[4/5] sm:aspect-[5/6]">
              <Image
                src="/images/service-cancer.jpg"
                alt="Compassionate healthcare environment — replace with foundation photography"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2" id="service-cancer">
            <p className="eyebrow mb-4">Healthcare &amp; cancer patient support</p>
            <h2
              id="healthcare-heading"
              className="font-display text-4xl tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
            >
              Support through serious health challenges.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">
              Healthcare assistance is one part of our wider work. We stand with
              people who need healthcare support — including cancer patients and
              their families during challenging periods of treatment and care.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-foreground sm:text-[0.9375rem]">
              {[
                "Healthcare support with dignity",
                "Cancer patient and family support",
                "Compassion at the centre of every interaction",
                "Community wellbeing as a shared responsibility",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted-soft">
              Support is offered as assistance during difficult periods. This
              does not mean the foundation provides medical treatment, hospital
              services, medicines, or guaranteed financial amounts unless
              separately confirmed.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/#get-support" size="lg">
                Get Support
              </Button>
              <Button href="/#donate" variant="secondary" size="lg">
                Support Healthcare
              </Button>
            </div>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}

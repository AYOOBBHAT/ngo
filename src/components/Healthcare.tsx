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
                src="/images/healthcare.jpg"
                alt="Quiet healthcare environment focused on patient dignity — replace with foundation photography"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <p className="eyebrow mb-4">Healthcare</p>
            <h2
              id="healthcare-heading"
              className="font-display text-4xl tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
            >
              Healthcare should reach everyone.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">
              Accessible care, offered with compassion and dignity, strengthens
              community wellbeing. The foundation works to support people who
              need healthcare assistance — without reducing anyone to a
              statistic or a slogan.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-foreground sm:text-[0.9375rem]">
              {[
                "Accessibility to care and support",
                "Compassion at the centre of every interaction",
                "Dignity for every person seeking help",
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
              {/* Content guard: no invented medical services */}
              Specific medical services and treatment programmes will be listed
              here once supplied by the foundation.
            </p>
            <div className="mt-8">
              <Button href="/#get-involved" size="lg">
                Support Healthcare
              </Button>
            </div>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}

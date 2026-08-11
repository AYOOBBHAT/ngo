import Image from "next/image";
import Link from "next/link";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { org } from "@/content/site";

export function About() {
  return (
    <SectionReveal
      as="section"
      id="about"
      className="scroll-mt-24 py-16 md:py-24"
      aria-labelledby="about-heading"
    >
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 xl:gap-20">
          <div>
            <p className="eyebrow mb-4">About the foundation</p>
            <h2
              id="about-heading"
              className="font-display text-4xl tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
            >
              Built to serve with dignity.
            </h2>
          </div>

          <div className="max-w-xl">
            <p className="text-lg leading-relaxed text-muted">
              <strong className="font-semibold text-foreground">
                {org.name}
              </strong>{" "}
              is a charitable trust based in{" "}
              {org.locationShort}. We offer healthcare, education and support
              for families who need it most — through focused assistance across
              our areas of support.
            </p>
            <p className="mt-5 text-base leading-relaxed text-muted">
              Registration documents identify the organisation as a trust, with
              registration processed through the Sub Registrar Office, Kupwara.
              A CID Jammu &amp; Kashmir non-involvement certificate forms part
              of the foundation&apos;s verification record.
            </p>
            <div
              className="cms-placeholder mt-6"
              data-cms-placeholder="true"
              data-field="mission-statement"
            >
              <p className="text-sm leading-relaxed text-muted">
                Add official mission statement — placeholder until the foundation
                provides formal wording.
              </p>
              <p className="mt-3 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-accent/60">
                Editable content placeholder
              </p>
            </div>
            <Link
              href="/#our-work"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
            >
              Learn more
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>

        <div className="mt-12 overflow-hidden rounded-[2rem] border border-border shadow-[var(--shadow-md)] md:mt-16">
          <div className="relative aspect-[16/9] md:aspect-[21/9]">
            <Image
              src="/images/about.jpg"
              alt="Mountain landscape reflecting the foundation’s home region — replace with local photography"
              fill
              loading="lazy"
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}

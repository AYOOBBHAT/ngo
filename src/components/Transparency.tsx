import Link from "next/link";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { Button } from "@/components/ui/Button";
import { transparency } from "@/content/site";

export function Transparency() {
  const rows = [
    { label: "Trust Name", value: transparency.trustName },
    { label: "Location", value: transparency.location },
    { label: "Registration", value: transparency.registration },
    { label: "Verification", value: transparency.verification },
  ];

  return (
    <SectionReveal
      as="section"
      id="transparency"
      className="scroll-mt-24 pb-8 md:pb-12"
      aria-labelledby="transparency-heading"
    >
      <div className="container-site">
        <div className="overflow-hidden rounded-[2rem] border border-border bg-foreground text-white">
          <div className="grid gap-10 p-8 md:grid-cols-[1fr_1.1fr] md:gap-12 md:p-12 lg:p-14">
            <div>
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-white/55">
                Trust &amp; accountability
              </p>
              <h2
                id="transparency-heading"
                className="mt-4 font-display text-3xl tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
              >
                Built on trust and accountability.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
                {transparency.notes}
              </p>
              <div className="mt-8">
                <Button
                  href="/documents"
                  className="bg-white text-foreground hover:bg-white/90"
                >
                  View Documents
                </Button>
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm md:p-8">
              <div className="mb-6 flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50">
                  Public record summary
                </span>
                <span className="rounded-full border border-white/15 px-2.5 py-1 text-[0.65rem] uppercase tracking-[0.12em] text-white/55">
                  Redacted view
                </span>
              </div>
              <dl className="space-y-5">
                {rows.map((row) => (
                  <div key={row.label}>
                    <dt className="text-xs uppercase tracking-[0.12em] text-white/45">
                      {row.label}
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-white sm:text-[0.9375rem]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-8 text-xs leading-relaxed text-white/45">
                Personal identifiers, contact numbers, financial references, and
                certificate numbers from registration materials are intentionally
                omitted.{" "}
                <Link
                  href="/documents"
                  className="underline decoration-white/30 underline-offset-2 hover:decoration-white/70"
                >
                  See document policy
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}

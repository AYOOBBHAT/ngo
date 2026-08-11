import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import { transparency } from "@/content/site";

export const metadata: Metadata = {
  title: "Documents & Transparency",
  description:
    "Public-facing trust and verification information for Syeda Memorial Charitable Health Foundation. Sensitive personal data from registration materials is not published.",
};

export default function DocumentsPage() {
  const cards = [
    {
      title: "Trust registration",
      body: "Trust registration documentation is available for authorised review. Public summary confirms registration through the Sub Registrar Office, Kupwara.",
      status: "Available on request",
    },
    {
      title: "CID J&K verification",
      body: "A Criminal Investigation Department (Jammu & Kashmir) non-involvement certificate forms part of the foundation’s verification record.",
      status: "Available on request",
    },
  ];

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24 pb-16 md:pt-28 md:pb-24">
        <div className="container-site">
          <p className="eyebrow mb-4">Transparency</p>
          <h1 className="max-w-3xl font-display text-4xl tracking-tight text-foreground sm:text-5xl">
            Documents &amp; public records
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            This page shares only appropriate public-facing information about{" "}
            {transparency.trustName}. Registration materials contain sensitive
            personal information that is never displayed on this website.
          </p>

          <div className="mt-10 rounded-[1.75rem] border border-border bg-surface p-6 shadow-[var(--shadow-sm)] sm:p-8">
            <h2 className="font-display text-2xl tracking-tight">
              Public summary
            </h2>
            <dl className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <dt className="text-xs uppercase tracking-[0.12em] text-muted-soft">
                  Trust Name
                </dt>
                <dd className="mt-1.5 text-sm font-medium">{transparency.trustName}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.12em] text-muted-soft">
                  Location
                </dt>
                <dd className="mt-1.5 text-sm font-medium">{transparency.location}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.12em] text-muted-soft">
                  Registration
                </dt>
                <dd className="mt-1.5 text-sm font-medium">
                  {transparency.registration}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.12em] text-muted-soft">
                  Verification
                </dt>
                <dd className="mt-1.5 text-sm font-medium">
                  {transparency.verification}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {cards.map((card) => (
              <article
                key={card.title}
                className="rounded-[1.75rem] border border-dashed border-border-strong bg-background-soft/50 p-6 md:p-8"
              >
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-display text-xl tracking-tight">
                    {card.title}
                  </h2>
                  <span className="shrink-0 rounded-full border border-border bg-surface px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-muted">
                    Redacted
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {card.body}
                </p>
                <p className="mt-6 text-xs font-medium text-accent">{card.status}</p>
                <div
                  className="mt-6 flex h-36 items-center justify-center rounded-2xl border border-border bg-surface/80 text-center text-xs text-muted-soft"
                  aria-hidden
                >
                  Document preview placeholder
                  <br />
                  (public-safe / redacted version only)
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-[1.5rem] border border-border bg-accent-soft/40 p-6 text-sm leading-relaxed text-foreground">
            <h2 className="font-semibold">What we never publish</h2>
            <p className="mt-2 text-muted">
              PAN numbers, Aadhaar information, personal phone numbers, personal
              addresses, payment references, certificate numbers, identity card
              numbers, signatures, fingerprints, or other sensitive personal
              data from registration documents.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/#contact">Request document access</Button>
            <Button href="/" variant="secondary">
              Back to home
            </Button>
          </div>

          <p className="mt-8 text-sm text-muted">
            See also our{" "}
            <Link href="/privacy" className="font-medium text-accent hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
